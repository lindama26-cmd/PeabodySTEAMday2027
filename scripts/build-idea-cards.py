"""Rebuild the static activity card grid and dialogs from idea-catalog.json."""
from pathlib import Path
from html import escape as h
import json,re
root=Path(__file__).resolve().parent.parent
items=json.loads((root/'idea-catalog.json').read_text())
start='<!-- VISUAL_IDEAS_START -->';end='<!-- VISUAL_IDEAS_END -->'
section='<section class="wrap ideas-section visual-ideas-section">'
section+='<div class="ideas-toolbar"><div class="filters" role="group" aria-label="Filter activity ideas">'
for key,label in [('all','All ideas'),('science','Science'),('technology','Technology'),('engineering','Engineering'),('art','Art'),('math','Math')]:
 section+=f'<button class="filter{" selected" if key=="all" else ""}" data-filter="{key}" aria-pressed="{str(key=="all").lower()}">{label}</button>'
section+=f'</div><p id="idea-count" role="status" aria-live="polite">{len(items)} ideas to explore</p></div>'
section+='<p class="ideas-note">Tap a card for details. Grade ranges follow the shared plans; ideas are not confirmed 2027 stations.</p>'
section+='<a class="archive-folder-link" href="https://drive.google.com/drive/folders/1BWvztP7nuMEsMtl8EfHxERZ5NbVMaGhb" target="_blank" rel="noopener noreferrer">Browse the shared project folder <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>'
section+='<div class="visual-ideas-grid">\n'
dialogs=''
for x in items:
 key=x['key'];title=x['title'];grade=x['grade'];dialog=f'idea-{key}-dialog';url=x.get('url','#'+dialog)
 section+=f'<article class="idea-card visual-idea-card" data-category="{h(" ".join(x["categories"]))}" data-source="{"shared-archive" if x.get("url") else "planning-idea"}"><a class="idea-card-link" href="{h(url,quote=True)}" data-idea-dialog="{dialog}" aria-haspopup="dialog" aria-controls="{dialog}" aria-labelledby="idea-{key}-title" aria-describedby="idea-{key}-grade idea-{key}-description">'
 lowres=' idea-lowres' if key in ['lava-lamp','clay-volcano'] else ''
 existing=' idea-existing-photo' if x['image_origin']=='Existing STEAM Day photo' else ''
 section+=f'<div class="idea-key-visual{lowres}{existing}"><img src="{h(x["image"],quote=True)}" width="640" height="400" loading="lazy" decoding="async" alt=""></div>'
 section+=f'<div class="idea-card-body"><p class="idea-card-grade" id="idea-{key}-grade">{h(grade)}</p><h2 class="idea-card-title" id="idea-{key}-title">{h(title)}</h2><p class="idea-card-description" id="idea-{key}-description">{h(x["blurb"])}</p></div></a></article>\n'
 dialogs+=f'<dialog class="idea-dialog" id="{dialog}" aria-labelledby="{dialog}-title"><div class="idea-dialog-heading"><div><p class="idea-dialog-grade">{h(grade)}</p><h2 id="{dialog}-title">{h(title)}</h2></div><form method="dialog"><button class="role-close" aria-label="Close {h(title,quote=True)}" autofocus><span aria-hidden="true">×</span></button></form></div><div class="idea-dialog-content"><p class="idea-dialog-intro">{h(x["blurb"])}</p>'
 details=x.get('details',[])
 if 'gather' in x:details=[{'title':'Gather','text':x['gather']},{'title':'Try it','text':x['tryit']},{'title':'Ask a curious question','text':x['question']}]
 for d in details:dialogs+=f'<h3>{h(d["title"])}</h3><p>{h(d["text"])}</p>'
 if x.get('url'):
  label='Open project plan' if x['kind']=='Project plan' else 'View suggested resource'
  dialogs+=f'<a class="button idea-project-link" href="{h(x["url"],quote=True)}" target="_blank" rel="noopener noreferrer">{label} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>'
  dialogs+=f'<p class="idea-picture-credit">{h(x["image_origin"])}.</p>'
 dialogs+='</div></dialog>\n'
section+='</div></section>'
block=start+'\n'+section+'\n'+dialogs+end
p=root/'activity-ideas.html';s=p.read_text()
if start in s:s=s[:s.index(start)]+block+s[s.index(end)+len(end):]
else:
 a=s.index('<section class="wrap ideas-section">');b=s.rindex('</section></main>')+len('</section>')
 s=s[:a]+block+s[b:]
p.write_text(s)
print(f'Built {len(items)} whole-card links and {len(items)} detail dialogs.')
