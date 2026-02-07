from PIL import Image

try:
    img_path = 'app-icon.png'
    ico_path = 'app-icon.ico'
    img = Image.open(img_path)
    
    # Define sizes for the ICO file
    icon_sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)]
    
    img.save(ico_path, format='ICO', sizes=icon_sizes)
    print(f"Success: Created {ico_path} from {img_path}")
    
except Exception as e:
    print(f"Error converting icon: {e}")
