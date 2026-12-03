"""Build public/assets/film-atlas.webp from the banner order in src/scripts/film.js."""

from ast import literal_eval
from pathlib import Path
import re

from PIL import Image


def main():
    root = Path(__file__).resolve().parent
    source = (root / 'src' / 'scripts' / 'film.js').read_text(encoding='utf-8')
    groups = re.findall(r'^\s+banners:\s*(\[[^\]]+\]),', source, re.MULTILINE)
    banners = [banner for group in groups for banner in literal_eval(group)]
    if not banners or len(banners) != len(set(banners)):
        raise ValueError('Expected a nonempty list of distinct film banners')

    columns, cell_width, cell_height = (
        int(re.search(rf'const {name} = (\d+);', source)[1])
        for name in ('atlasColumns', 'atlasCellWidth', 'atlasCellHeight')
    )
    rows = (len(banners) + columns - 1) // columns
    atlas = Image.new('RGB', (cell_width * columns, cell_height * rows), '#202022')
    for index, name in enumerate(banners):
        with Image.open(root / 'public' / 'assets' / 'film' / f'banner-{name}.webp') as image:
            cell = image.convert('RGB').resize((cell_width, cell_height), Image.Resampling.LANCZOS)
        atlas.paste(cell, ((index % columns) * cell_width, (index // columns) * cell_height))

    atlas.save(root / 'public' / 'assets' / 'film-atlas.webp', 'WEBP', quality=85, method=6)


if __name__ == '__main__':
    main()
