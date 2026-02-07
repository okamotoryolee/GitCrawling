import { NextResponse } from 'next/server';
import fs from 'fs-extra';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Helper to clean GitHub URL and get owner/repo
function parseGitHubUrl(url: string) {
  try {
    const cleanUrl = url.replace(/\/$/, ''); // Remove trailing slash
    // Match standard pattern: github.com/owner/repo
    const match = cleanUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/);
    if (!match) return null;
    return { owner: match[1], repo: match[2].replace('.git', '') };
  } catch (e) {
    return null;
  }
}

async function fetchRepoFile(owner: string, repo: string, filename: string, branch: string = 'main') {
  const possibleBranches = ['main', 'master'];

  for (const b of possibleBranches) {
    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${b}/${filename}`;
    try {
      const res = await fetch(rawUrl);
      if (res.ok) {
        return await res.text();
      }
    } catch (e) {
      console.error(`Failed to fetch ${rawUrl}:`, e);
    }
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const { url, savePath, apiKey } = await req.json();

    if (!url || !savePath || !apiKey) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const repoInfo = parseGitHubUrl(url);
    if (!repoInfo) {
      return NextResponse.json({ error: 'Invalid GitHub URL' }, { status: 400 });
    }

    const { owner, repo } = repoInfo;

    // Fetch README and package.json
    const readme = await fetchRepoFile(owner, repo, 'README.md');
    const packageJson = await fetchRepoFile(owner, repo, 'package.json');

    if (!readme && !packageJson) {
      return NextResponse.json({ error: 'Could not fetch repository files (README or package.json). Is the repository private or URL incorrect?' }, { status: 404 });
    }

    // AI Analysis
    const genAI = new GoogleGenerativeAI(apiKey.trim());

    const prompt = `
    Analyze the following GitHub repository information and create a comprehensive report in Japanese.
    
    Repository: ${owner}/${repo}
    
    --- README.md ---
    ${readme ? readme.slice(0, 20000) : '(Not Found)'}
    
    --- package.json ---
    ${packageJson ? packageJson.slice(0, 5000) : '(Not Found)'}
    
    Please include the following sections in your report (use Markdown):
    1. **Project Overview** (概要): What is this project and what does it do?
    2. **Key Features** (特徴): Main features and capabilities.
    3. **Tech Stack** (技術スタック): Languages, frameworks, and libraries used.
    4. **Installation & Usage** (インストールと使い方): How to set it up and run it locally.
    5. **Folder Structure** (if inferable): Brief structure description.
    
    Keep it concise but informative.
    `;

    // Setup model fallback - UPDATED based on available models
    // User has access to Gemini 2.0/2.5 series
    const modelsToTry = ["gemini-2.0-flash", "gemini-flash-latest", "gemini-2.5-flash"];
    let model = null;
    let result = null;
    let lastError = null;

    for (const modelName of modelsToTry) {
      try {
        console.log(`Attempting with model: ${modelName}`);
        model = genAI.getGenerativeModel({ model: modelName });
        // Test generation to see if model works
        result = await model.generateContent(prompt);
        if (result) break; // If successful, exit loop
      } catch (e: any) {
        console.log(`Model ${modelName} failed:`, e.message);
        lastError = e;
        continue;
      }
    }

    if (!result) {
      throw new Error(`All models failed. Last error: ${lastError?.message}`);
    }
    const responseText = result.response.text();

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const suggestedFilename = `${repo}-report-${timestamp}.md`;

    return NextResponse.json({
      success: true,
      message: 'Analysis complete',
      summary: responseText,
      suggestedFilename: suggestedFilename
    });

  } catch (error: any) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
