"""Copies the checked World Geography topics (and the two solar-system topics of the science bank)
from the MCQ data bank into src/data/practice/world-geography.
Run: python3 tools/practice/export_world_geography.py /path/to/GYRUS-SULCUS-MCQ-BANK"""
import glob, json, os, sys

BANK = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '../../src/data/practice/world-geography')
TOPICS = [
    ('science_tech/topics/76-*', 'solar-system', 'सौरमंडल एवं ग्रह', 'Solar System and Planets'),
    ('science_tech/topics/77-*', 'sun-earth-moon', 'सूर्य, पृथ्वी एवं चंद्रमा', 'Sun, Earth and Moon'),
    ('world_geography/topics/*-asia', 'asia', 'एशिया', 'Asia'),
    ('world_geography/topics/*-africa', 'africa', 'अफ्रीका', 'Africa'),
    ('world_geography/topics/*-europe', 'europe', 'यूरोप', 'Europe'),
    ('world_geography/topics/*-americas', 'americas', 'उत्तर एवं दक्षिण अमेरिका', 'North and South America'),
    ('world_geography/topics/*-australia-antarctica', 'australia-antarctica', 'ऑस्ट्रेलिया, ओशिनिया एवं अंटार्कटिका', 'Australia, Oceania and Antarctica'),
    ('world_geography/topics/*-mountains-deserts-landforms', 'mountains-deserts', 'पर्वत, पठार, मरुस्थल एवं स्थलरूप', 'Mountains, Plateaus, Deserts and Landforms'),
    ('world_geography/topics/*-rivers-lakes-seas', 'rivers-lakes-seas', 'नदियाँ, झीलें, समुद्र एवं जलडमरूमध्य', 'Rivers, Lakes, Seas and Straits'),
    ('world_geography/topics/*-industries-minerals-agriculture', 'industries-minerals', 'उद्योग, खनिज एवं कृषि', 'Industries, Minerals and Agriculture'),
    ('world_geography/topics/*-tribes-peoples', 'tribes', 'विश्व की जनजातियाँ', 'Tribes of the World'),
    ('world_geography/topics/*-famous-places-nicknames', 'famous-places', 'प्रसिद्ध स्थान एवं भौगोलिक उपनाम', 'Famous Places and Geographical Nicknames'),
]
os.makedirs(OUT, exist_ok=True)
index, total = [], 0
for pat, key, hi, en in TOPICS:
    src, = glob.glob(f'{BANK}/{pat}.json')
    out = []
    for x in json.load(open(src, encoding='utf-8')):
        opts = [{'hi': x[f'option_{c}_hi'], 'en': x[f'option_{c}_en']} for c in 'abcd']
        assert len({o['hi'] for o in opts}) == len({o['en'] for o in opts}) == 4, x['id']
        out.append({'id': x['id'], 'q': {'hi': x['question_hi'], 'en': x['question_en']}, 'o': opts,
                    'a': 'abcd'.index(x['correct_answer']), 'e': {'hi': x['explanation_hi'], 'en': x['explanation_en']}})
    json.dump(out, open(f'{OUT}/{key}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    index.append({'key': key, 'hi': hi, 'en': en}); total += len(out)
json.dump(index, open(f'{OUT}/_topics.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(index), 'topics', total, 'questions')
