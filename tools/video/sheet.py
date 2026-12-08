import sys, glob
from PIL import Image
fs = sorted(glob.glob(sys.argv[1] + '/t*.png')); out = sys.argv[2]
ims = [Image.open(f) for f in fs]; w, h = 640, 360; cols = 2; rows = (len(ims) + 1) // 2
sheet = Image.new('RGB', (w * cols, h * rows))
for i, im in enumerate(ims): sheet.paste(im.resize((w, h), Image.LANCZOS), ((i % cols) * w, (i // cols) * h))
sheet.save(out)
