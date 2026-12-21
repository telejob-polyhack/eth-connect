#!/usr/bin/env python3
"""Import original public page content with the owner's permission."""
import argparse,json,re,sys
from pathlib import Path
from urllib.request import Request,urlopen
from urllib.parse import urljoin,urlparse
from bs4 import BeautifulSoup
ROOT=Path(__file__).resolve().parents[1]; BASE='https://telejob.ch/'; HOSTS={'telejob.ch','www.telejob.ch'}
p=argparse.ArgumentParser(description=__doc__);p.add_argument('--local',type=Path);p.add_argument('--page',action='append',default=[]);p.add_argument('--limit',type=int,default=40);args=p.parse_args()
def key(url):return urlparse(url).path.rstrip('/') or '/'
def read(url):
 if args.local:
  slug=key(url).strip('/') or 'index'; f=args.local/(slug+'.html')
  if not f.exists():f=args.local/slug/'index.html'
  return f.read_text(encoding='utf-8')
 with urlopen(Request(url,headers={'User-Agent':'ETH Connect authorized content migration'}),timeout=20) as r:return r.read().decode(r.headers.get_content_charset() or 'utf-8',errors='replace')
def is_page(url):
 u=urlparse(url);return u.scheme in ('https','http') and u.netloc in HOSTS and not u.query and not re.search(r'\.[a-zA-Z0-9]+$',u.path) and not u.path.startswith(('/wp-','/feed','/category/','/tag/','/author/'))
def rebrand(text):
 # Replace display names without altering legacy email addresses or web domains.
 return re.sub(r'(?i)\btelejob\b(?!\.ch\b)', 'ETH Connect', text)
def clean(node,url):
 soup=BeautifulSoup(str(node),'html.parser')
 for el in soup.select('script,style,link,meta,object,embed,base,noscript,.et_pb_menu,.et_pb_fullwidth_menu'):el.decompose()
 for el in soup.find_all(True):
  if el.name=='iframe':
   src=urljoin(url,el.get('src',''))
   if urlparse(src).netloc not in {'www.youtube.com','www.youtube-nocookie.com','player.vimeo.com','youtube.com','vimeo.com'}:el.decompose();continue
   el['loading']='lazy';el['title']=el.get('title','Embedded video')
  for k in list(el.attrs):
   if k.lower().startswith('on') or k in ('style','srcdoc','formaction','contenteditable'):del el.attrs[k]
  for k in ('href','src','poster','action'):
   if not el.get(k) or el[k].startswith('#'):continue
   absolute=urljoin(url,el[k])
   if urlparse(absolute).scheme not in ('http','https','mailto','tel'):del el.attrs[k];continue
   el[k]=absolute
  if el.name=='img':
   source=el.get('data-src') or el.get('data-lazy-src') or el.get('src')
   if source and urlparse(urljoin(url,source)).scheme in ('http','https'):el['src']=urljoin(url,source)
   if re.search(r'telejob[ _-]*logo',str(el),re.I):el['src']='/assets/wordmark-color.svg';el['alt']='ETH Connect'
   el['loading']='lazy';el.attrs.pop('srcset',None);el.attrs.pop('sizes',None)
  if 'et_pb_number_counter' in el.get('class',[]):
   n=el.get('data-number-value') or el.get('data-number');number=el.select_one('.percent-value')
   if n and number:number.string=str(n)
 for el in soup.find_all('form'):
  replacement=soup.new_tag('a',href=url);replacement.string='Open original page to use this form';replacement['class']='et_pb_button';el.replace_with(replacement)
 for el in soup.find_all(True):
  for k in ('alt','title','aria-label'):
   if isinstance(el.get(k),str):el[k]=rebrand(el[k])
 for node in soup.find_all(string=True):
  if node.parent.name in ('script','style'):continue
  label=str(node)
  if node.parent.name=='a' and re.fullmatch(r'[^\s@]+@(?:www\.)?telejob\.ch',label.strip(),re.I):
   label='Email us'
  elif node.parent.name=='a' and re.fullmatch(r'(?:https?://)?(?:www\.)?telejob\.ch/?',label.strip(),re.I):
   label='Original website'
  branded=rebrand(label)
  if branded!=str(node):node.replace_with(branded)
 return soup
queue=[urljoin(BASE,x) for x in ['/','/about-us/','/projects/']+args.page];pages={};nav=[];footer='';failures=[];seen=set()
while queue and len(seen)<args.limit:
 url=queue.pop(0);slug=key(url)
 if slug in seen:continue
 seen.add(slug)
 try:
  soup=BeautifulSoup(read(url),'html.parser');node=soup.select_one('#et-boc .et-l--post .et_builder_inner_content, #main-content .et_builder_inner_content, #main-content, main, article.page, .entry-content')
  if node is None:raise ValueError('No page content container found')
  if slug=='/':
   menu=soup.select_one('#top-menu, .et_pb_menu__menu nav, header nav, #main-header nav')
   if menu:
    for a in menu.find_all('a',href=True):
     label=rebrand(a.get_text(' ',strip=True));href=urljoin(url,a['href'])
     if label and label not in [x['label'] for x in nav]:nav.append({'label':label,'href':href})
     if is_page(href):queue.append(href)
   foot=soup.select_one('#main-footer,.et-l--footer,footer')
   if foot:
    contact=next((x for x in foot.find_all(['h2','h3','h4','h5']) if 'contact' in x.get_text(strip=True).lower()),None)
    if contact:footer=str(clean(contact.parent,url))
  for a in node.find_all('a',href=True):
   href=urljoin(url,a['href'])
   if is_page(href):queue.append(href)
  output=clean(node,url);sections=output.select('.et_pb_section');outer=[s for s in sections if not s.find_parent(class_='et_pb_section')]
  html=''.join(str(x) for x in outer) if outer else '<div class="source-content">'+str(output)+'</div>'
  pages[slug]={'title':rebrand(soup.title.get_text(strip=True)) if soup.title else slug,'html':html,'source':url};print('Imported',slug)
 except Exception as e:failures.append({'url':url,'error':str(e)});print('Skipped',url,e,file=sys.stderr)
if not pages:sys.exit('No pages imported; existing source file unchanged.')
def rewrite(url):
 u=urlparse(url)
 return (u.path or '/')+('#'+u.fragment if u.fragment else '') if u.netloc in HOSTS and key(url) in pages and not u.query else url
for page in pages.values():
 soup=BeautifulSoup(page['html'],'html.parser')
 for a in soup.find_all('a',href=True):
  if a.get_text(strip=True)!='Open original page to use this form':a['href']=rewrite(a['href'])
 page['html']=str(soup)
for item in nav:item['href']=rewrite(item['href'])
(ROOT/'src/imported-content.js').write_text('// Generated by import_content.py\nexport const imported = '+json.dumps(pages,ensure_ascii=False)+';\nexport const importedNav = '+json.dumps(nav,ensure_ascii=False)+';\nexport const importedFooter = '+json.dumps(footer,ensure_ascii=False)+';\n',encoding='utf-8')
(ROOT/'migration-report.json').write_text(json.dumps({'imported':list(pages),'skipped':failures,'unvisited':queue},indent=2),encoding='utf-8');print('Review migration-report.json before deployment.')
