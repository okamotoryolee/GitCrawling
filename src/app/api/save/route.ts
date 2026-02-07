import { NextResponse } from 'next/server';
import fs from 'fs-extra';
import path from 'path';

export async function POST(req: Request) {
    try {
        const { content, savePath, filename } = await req.json();

        if (!content || !savePath || !filename) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Ensure directory exists
        await fs.ensureDir(savePath);

        // Construct full path
        const fullPath = path.join(savePath, filename);

        // Write file
        await fs.writeFile(fullPath, content);

        return NextResponse.json({
            success: true,
            message: 'File saved successfully',
            filePath: fullPath
        });

    } catch (error: any) {
        console.error('Save error:', error);
        return NextResponse.json({ error: error.message || 'Failed to save file' }, { status: 500 });
    }
}
