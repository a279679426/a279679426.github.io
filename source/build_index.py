"""Regenerate the bilingual search catalog from published HTML. Python 3, no dependencies."""
from pathlib import Path
import re,json,html
root=Path(__file__).resolve().parents[1]
def clean(t):
 return ' '.join(html.unescape(re.sub('<[^>]*>',' ',t)).split())
def capture(rx,source):
 return clean(re.search(rx,source,re.S)[1])
def collect(folder,en):
 home=(folder/'index.html').read_text()
 out={}
 def item(url,kind,label,title,desc='',keys=''):
  out[url]=[kind,label,title,desc,keys]
 def lang(zh,eng):return eng if en else zh
 for path,zh,eng,keys in [
 ('coaching','一对一 AI 私教','One-on-one AI coaching','合作 服务 陪跑 私教 入门 ai coach training consulting'),
 ('contact','微信咨询与项目合作','WeChat and collaboration','咨询 微信 联系 约聊 合作 WeChat contact work together'),
 ('workbench','选题练习 · 今天你当导演','Direct a short video','互动 体验 试一次 AI 私教 模拟 选评论 分镜 片场 video demo practice session'),
 ('top','上海工作室 · 彩蛋和明信片','Studio hunt and Shanghai postcard','票根 探索 盖章 机器人 吉他 彩蛋 咖啡 桌面 互动 首页 上海工作室 robot surprise easter egg postcard'),
 ('about','全息人物扫描','Hologram scanner','3D 旋转 全息 模型 scanner hologram rotate'),
 ('bio','认识 Blake · 郑丁铭','About Blake Zheng','自我介绍 技术 栈 丁丁 个人经历 上海 Dingming Shanghai'),
 ('training','健身私教与训练方法','Strength training and coaching','胸 背 肩 两练 健身 训练 体态纠正两练理论 圆肩 驼背 翼状肩胛 gym training fitness posture back shoulders'),
 ('team-projects','Web3 黑客松团队项目','Web3 hackathon projects','web3 hackathon 团队'),
 ('honors','比赛与技术认证','Competitions and certifications','证书 荣誉 竞赛 比赛 awards certificates')]:
  item('index.html#'+path,'visit',lang('服务','Services') if path in ['coaching','contact','training'] else lang('关于我','About'),lang(zh,eng),'',keys)
 for path,summary,body in re.findall(r'<details name="ai-case" id="(case-[a-z]+)"[^>]*><summary>(.*?)</summary>(.*?)</details>',home,re.S):
  body=re.sub(r'<a class="case-try"[^>]*>.*?</a>', '', body)
  item('index.html#'+path,'visit',lang('AI 私教','AI coaching'),clean(summary),capture('<p>(.*?)</p>',body),clean(body))
 assert len(out)==13
 for f in ['projects','library','growth','creator-ip','business','development','fde','web3','guides']:
  p=(folder/(f+'.html')).read_text()
  title=capture(r'<h1[^>]*>(.*?)</h1>',p)
  item(f+'.html','visit',lang('目录','Directory'),title,capture('<meta name="description" content="(.*?)"',p),f)
 for href,key,body in re.findall(r'<a class="row" href="([^"]*)" data-g="\d+" data-search="([^"]*)"[^>]*>(.*?)</a>',(folder/'projects.html').read_text(),re.S):
  item(href,'project',capture(r'class="meta">(.*?)</span>',body),capture('<b>(.*?)</b>',body),capture('<small>(.*?)</small>',body),html.unescape(key))
 assert len(out)==73,len(out)
 for kind,key,href,body in re.findall(r'<a class="entry" data-type="(\w+)" data-key="([^"]*)" href="([^"]*)">(.*?)</a>',(folder/'library.html').read_text(),re.S):
  title=capture('<h3>(.*?)</h3>',body)
  if href in out:
   out[href][4]+=' '+title+' '+html.unescape(key)
  else:
   item(href,'note',capture('<span>(.*?)</span>',body),title,capture('<p>(.*?)</p>',body),html.unescape(key) if kind!='notes' else '')
 assert len(out)==131,len(out)
 for p in sorted(folder.glob('lab*.html')):
  htmltext=p.read_text()
  title=capture('<a href="[^"]+" aria-current="page">(.*?)</a>',htmltext)
  item(p.name,'visit',lang('AI 实验室','AI Lab'),title,capture('<meta name="description" content="(.*?)"',htmltext),'Agnes AI 实验室 lab')
 return out
if __name__=='__main__':
 zh=collect(root,False)
 en=collect(root/'en',True)
 assert zh.keys()==en.keys()
 rows=[]
 for link,(kind,label,title,desc,keywords) in zh.items():
  kind2,label2,title2,desc2,keywords2=en[link]
  assert kind==kind2 and (root/link.split('#')[0]).is_file()
  terms=' '.join(dict.fromkeys((keywords+' '+keywords2).split()))
  rows.append([link,kind,[label,title,desc],[label2,title2,desc2],terms])
 target=root/'assets/search-data.js'
 target.write_text('window.blakeCatalog='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
 print(len(rows),'distinct destinations',target.stat().st_size,'bytes')
