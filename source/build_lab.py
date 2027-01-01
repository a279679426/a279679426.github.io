"""Render both languages and crawlable example outputs from the same tool definitions."""
from pathlib import Path
from html import escape
site=Path(__file__).resolve().parents[1]
tools={}
def tool(name,zh,en): tools[name]=(zh,en)
tool('diagnose',
 ('需求诊断','哪件事，你每天都得重做？','描述你最费时间的一步，拿到一份可以自己验证的 AI 试跑方案。','我每周翻几十条项目群消息，手动复制到 Excel 写周报，最怕漏掉临时改的截止日。','拆解这件事','试着只处理一条变更','把“初稿周三交，改成周五”放进表格。保留原话、旧日期和新日期。没提负责人就留空，交给同事确认。换一批消息，逐条核对有没有漏改。'),
 ('Task check','What do you do on repeat?','Describe a slow step. Get a small AI workflow and a way to check it.','I copy project updates into Excel for our weekly report. I often miss deadline changes.','Plan a trial','Start with one change','For “move the draft from Wed to Fri”, keep the quote, previous date and new date. Leave the owner blank. Have a teammate check a second batch.'))
tool('find',
 ('项目推荐','你想用 AI 做什么？','从 51 个项目里找工具，看看能跑到哪一步，哪里还需要自己动手。','我想每天早上把 AI 热点整理成公众号草稿，发布之前自己检查。','帮我找项目','先跑一份离线早报','打开每日 AI 简报，用 preview.py 看两条虚构新闻的排版。确认格式后再换真实新闻源，单独测试公众号草稿。'),
 ('Project finder','What would you like to build?','Search 51 projects for a starting point and see what has actually been tested.','I want to turn AI news into a WeChat draft every morning and review it before publishing.','Find projects','Preview a digest offline','Run preview.py in AI Daily Digest. Check the layout with two fictional stories before connecting live feeds or testing WeChat drafts.'))
tool('business',
 ('AI 商业模式','谁愿意为你的技能付费？','说说职业、擅长的事、时间和资源。从 14 类商业模式和 16 个案例里找三个方向，先用一周验证。','我做电商运营三年，会写商品文案，不会编程，不想出镜。每天两小时，认识几位小店主。','设计验证计划','先找一位熟悉的店主','请他挑一个总被问尺码的商品。用三条真实问题改一版详情页，观察同类咨询有没有减少，再问他是否愿意为下一款付费。'),
 ('Business ideas','Who might pay for your skills?','Share your strengths, time and constraints. Compare three ideas across 14 models and 16 cases, then plan a one-week test.','I write product listings, know a few shop owners and have two hours a day. No coding or filming.','Plan a test','Start with one shop','Pick a product that gets the same sizing questions. Rewrite its listing using three examples. Check repeat questions and ask about a paid second listing.'))
tool('creator',
 ('短视频选题','哪句评论值得拍成视频？','贴几句去掉昵称的评论，找出真实需求，写一句开场白和三个能拍的镜头。','这 AI 真快！\nAI 写了三页纪要，散会还得挨个问谁来干。\n能不能直接生成待办？','设计三个镜头','三页纪要，谁来做？','拍下空白的负责人一栏，给 AI 一句“周五前交稿”，看它会不会猜人名。再补上“小林来写”，把两次结果并排给观众看。'),
 ('Video director','Which comment is a story?','Paste anonymous comments. Get a hook, a question to ask back and three shots you can film.','That was quick!\nI got three pages of notes and still had to ask who owns the task.\nCan it make a to-do list?','Plan three shots','Three pages, but who owns it?','Show an empty owner cell. Test “draft by Friday” and check for an invented name. Add “Lin will write it” and compare the outputs.'))
tool('interview',
 ('街采模拟','三次提问，找到真需求','你当记者，Agnes 扮演上海街头的路人。第三问后揭晓隐藏的麻烦，复盘你问对了什么。','最近一次加班，你手头正在忙什么？','递出话筒','试着追问上一次','对方说“整理东西太慢”，可以接一句“上次你从哪里复制，又粘贴到哪里？”问具体动作，比问愿不愿意用 AI 更容易发现需求。'),
 ('Street interview','Three questions on the street','Interview a fictional passerby in Shanghai. After three questions, uncover the problem and review your technique.','What were you doing the last time you worked late?','Ask a question','Ask about the last time','If they say “organizing is slow”, try “what did you copy and where did you paste it?” Specific actions reveal more than asking about interest in AI.'))
tool('fde',
 ('FDE 企业试点','哪一步值得先改？','写下团队流程、交接人和常见错误，模拟一份有人工复核和回退办法的企业试点。','售后客服检索到两份退货政策，旧版写七天，新版写十五天。新人经常答错，主管每天抽查。','设计小范围试点','先复查三个问题','准备新版适用、旧版适用和缺少购买日期各一条。要求回答附规则版本，缺日期时转人工，主管逐项签字后再扩大试点。'),
 ('FDE pilot','Which handoff breaks?','Describe the workflow, roles and failure. Design a narrow pilot with human review and a fallback.','Support finds conflicting return policies, seven days and fifteen days. New staff often quote the wrong one.','Scope a pilot','Start with three cases','Test one order per policy and one without a purchase date. Require a version citation. Hand missing dates to a human and have the lead review all three.'))
tool('library',
 ('经验问答','翻翻我的实战笔记','用自己的问题读经验。对照原文，挑一个今天就能试的动作。','客户说想要全自动，但不知道具体改哪一步。我第一次访谈应该问什么？','从经验里找答案','让对方演示一次','请实际操作的人打开最近一单，边做边说。记下每次切换窗口的原因，尤其是那句“这得看情况”。'),
 ('Field notes','Ask my field notes','Bring a question. Check the original notes and pick one action to try today.','A client wants full automation but cannot describe the bottleneck. What should I ask first?','Search notes','Ask for a demonstration','Watch the operator work through a recent order. Mark each context switch, especially when the explanation starts with “it depends”.'))
tool('prompt',
 ('提示词改写','把一句话写成可复用的指令','写下你平时怎么问 AI。补齐输入、输出和检查规则，复制后换一份材料再试。','帮我整理会议纪要，给我一个待办清单。','改写提示词','给空白留一个位置','从下方记录提取任务、负责人、截止日和原话。每项一行，未说明的字段填“待确认”。记录放在这里〔粘贴脱敏材料〕。'),
 ('Prompt editor','Make a prompt reusable','Share your current instruction. Set inputs, output format and checks, then test it on fresh material.','Summarize my meeting and give me a to-do list.','Rewrite prompt','Leave room for unknowns','Extract task, owner, deadline and supporting quote. One row per task. Use “unconfirmed” for missing details. Notes go here [redacted text].'))
tool('build',
 ('开发评估','第一版做到哪里？','描述谁要用、输入什么、想拿到什么。评估开发难度、依赖和第一版验收办法。','我想做一个求职工具，用户粘贴岗位描述和简历，自动选出最相关的三段经历。','评估第一版','先验证匹配依据','输入岗位要求和三段虚构经历，逐条标出能支持要求的原话。刻意放一项缺失的技能，检查工具会不会编造。排版和导出留到下一版。'),
 ('Build scope','What belongs in version one?','Tell me the user, input and goal. Check complexity, dependencies and the first acceptance test.','I want a job tool that compares a résumé with a job listing and picks the three most relevant experiences.','Scope version one','Test the evidence first','Match three fictional examples to the requirements. Leave one skill out and check if the tool invents evidence. Defer export and layout.'))
def url(k):return 'lab.html' if k=='diagnose' else 'lab-'+k+'.html'
base='https://a279679426.github.io/'
glyphs={
 'diagnose':'M3 13h5l3-9 3 16 3-9 1 2h3',
 'find':'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6M7 10h6M10 7v6',
 'library':'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
 'creator':'M3 10h18v10H3zm0 0-.9-4 17.4-4 .9 4ZM6 5l4 3m2-4 4 3m-5 6 4 2-4 2Z',
 'interview':'M8 11V6a4 4 0 1 1 8 0v5a4 4 0 0 1-8 0ZM5 11a7 7 0 0 0 14 0m-7 7v4m-4 0h8',
 'prompt':'M4 21 9 20 20 9l-5-5L4 15ZM12 7l5 5M5 2v6M2 5h6m11 10v6m-3-3h6',
 'business':'M4 4v16h17M8 15l4-5 3 2 6-8m-5 0h5v5',
 'fde':'M9 3h6v6H9zM3 16h6v5H3zm12 0h6v5h-6zM12 9v4m-6 3v-3h12v3',
 'build':'M8 7l-5 5 5 5m8-10 5 5-5 5M14 3l-4 18',
 'lock':'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
 'save':'M12 3v12M7 10l5 5 5-5M3 15v5h18v-5',
 'next':'M4 12h16m-7-7 7 7-7 7',
 'edit':'M4 9h11a6 6 0 0 1 0 12h-5M9 4 4 9l5 5',
 'star':'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z',
 'tick':'M5 12l4 4L19 6',
}
def svg(what):
 return f'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="{glyphs[what]}"/></svg>'
groups=[('日常工作','At work',['diagnose','find','library']),('内容创作','Create',['creator','interview','prompt']),('产品与生意','Build & sell',['business','fde','build'])]

for i in [0,1]:
 def t(a,b):return b if i else a
 root=site/'en' if i else site
 a=t('','../')+'assets/'
 for mode,pair in tools.items():
  title,head,desc,sample,action,example,output=map(escape,pair[i])
  file=url(mode)
  canon=base+t('','en/')+file
  rows=''
  for zh,eng,items in groups:
   rows+='<section><h2>'+t(zh,eng)+'</h2>'
   for k in items:
    flag=' aria-current="page"' if k==mode else ''
    rows+=f'<a href="{url(k)}"{flag}>{svg(k)}<span>{tools[k][i][0]}</span></a>'
   rows+='</section>'
  icon=t('AI 实验室','AI Lab')
  lang=t('zh-CN','en')
  opt=t('en/','../')+file
  label={'diagnose':('说说你的工作','Your workflow'),'find':('想找什么工具？','Your project idea'),'business':('技能和资源','Your strengths'),'creator':('评论或灵感','Comments or ideas'),'prompt':('原始指令','Original prompt'),'build':('产品想法','Your idea'),'interview':('你的提问','Your question'),'fde':('团队流程','Team workflow'),'library':('你遇到的问题','Your question')}[mode][i]
  privacy=t('点生成按钮才发送给 Agnes，请先脱敏。','Only the AI action sends text to Agnes. Remove private details.')
  draft=t('切换工具时，草稿暂存在本标签页。清空即可删除。','Drafts stay in this tab when switching tools. Clear to remove.')
  if mode=='interview':
   privacy=t('提交会把本轮采访发给 Agnes。请勿填写隐私。','Your interview goes to Agnes when you ask. Avoid private details.')
   draft=''

  local=('<button id="local" type="button">'+t('仅站内检索','Search locally')+'</button>') if mode in ('find','library') else ''
  page=f"""<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · {head} | Blake {icon}</title><meta name="description" content="{desc}">
<link rel="canonical" href="{canon}"><link rel="alternate" hreflang="zh-CN" href="{base+file}"><link rel="alternate" hreflang="en" href="{base+'en/'+file}">
<meta property="og:title" content="{head} · Blake"><meta property="og:description" content="{desc}"><meta property="og:image" content="{base}assets/studio.webp">
<link rel="icon" href="{a}blake.svg"><link rel="stylesheet" href="{a}lab.css?v=studio20">
<script defer src="{a}agnes.js?v=studio20"></script><script defer src="{a}lab.js?v=studio21"></script><script defer src="{a}room.js?v=lab18"></script></head>
<body class="atelier" data-tool="{mode}">
<header class="mast"><a class="brand" href="index.html"><img src="{a}blake.svg" width="34" alt="">Blake</a>
<a href="lab.html" class="mast-lab">{icon}</a><a href="projects.html">{t('项目','Projects')}</a><a href="index.html#coaching">{t('AI 私教','Coaching')}</a><a class="switch" href="{opt}">{t('EN','中文')}</a></header>
<main>
<div class="toolmenu"><button type="button" aria-expanded="false" aria-controls="tools">{svg(mode)}{title}<span>{t('切换工具','All tools')} ⌄</span></button><nav id="tools" aria-label="{icon}">{rows}</nav></div>
<article>
<header class="pad-head"><h1>{head}<svg viewBox="0 0 56 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="6"><path d="M9 23 15 5M21 32 43 13M30 43 50 40"/></svg></h1><p>{desc}</p></header>
<div class="benchtop">
<form id="trial">
<div class="row"><label for="idea">{label}</label><button type="button" id="sample">{svg('star')}<span>{t('填入示例','Use example')}</span></button></div>
<section id="person" hidden><i aria-hidden="true">{svg("interview")}</i><b></b> <button type="button" id="change">{t('换位路人','Next guest')}</button><div class="film-steps" aria-hidden="true"><i></i><i></i><i></i></div></section>
<div id="turns"></div>
<textarea id="idea" autocomplete="off" rows="5" maxlength="600" placeholder="{sample}" aria-describedby="privacy"></textarea>
<div class="row options"><button type="button" id="clear">{t('清空','Clear')}</button>{local}<small id="chars">0 / 600</small></div>
<div role="status" id="hint"></div>
<button id="go" class="primary" type="submit">{action} {svg('next')}</button>
<p id="privacy">{svg('lock')}<span>{privacy} {draft}</span></p>
<noscript>{t('启用 JavaScript 后可试用 AI。','Enable JavaScript for live results.')}</noscript>
</form>
<div class="tray">
<div class="machine">
<div class="deck"><i class="screw"></i><i class="grill"></i>
<button id="bot" type="button" aria-label="{t('逗逗小票机','Play with the printer')}"><i class="bezel"><i class="face"><i></i><i></i><i></i></i></i></button>
<i class="lights"><i></i><i></i><i></i></i>
<button type="button" id="dial" aria-label="{t('切换打印机颜色','Switch printer color')}" title="{t('换个颜色','Change color')}"><i></i></button>
<i class="screw"></i></div>
<i class="slot"></i>
</div>
<section id="paper" tabindex="-1" aria-label="{t('输出','Output')}">
<div class="receipt">{svg(mode)}<b id="kind">{t('示例输出','Sample result')}</b><span>{title}</span></div>
<div id="example"><h2>{example}</h2><p>{output}</p></div>
<div id="status" role="status"></div>
<div class="waiting" hidden><i></i><i></i><i></i><button type="button" id="stop">{t('停止等待','Stop waiting')}</button></div>
<div id="answer" hidden></div><div id="refs"></div>
<div id="actions" hidden><button type="button" id="copy">{t('复制结果','Copy result')}</button><button type="button" id="save">{svg('save')}{t('下载','Save')}</button><button type="button" id="wx">{t('找丁丁聊聊','Talk to Blake')} ↗</button></div>
<textarea readonly id="manual" aria-label="{t('手动复制','Copy manually')}" hidden></textarea>
<div class="receipt-end"><i aria-hidden="true"></i><span>Blake’s Lab</span><button type="button" id="edit" hidden>{svg('edit')}{t('回到输入','Edit input')}</button></div>
</section></div></div>
<footer><a href="index.html#top">← {t('回上海工作室','Back to the studio')}</a><a href="library.html">{t('读经验','Read notes')} ↗</a></footer></article>
</main>
<dialog id="qr" aria-labelledby="contact-title"><button autofocus aria-label="{t('关闭','Close')}">×</button><h2 id="contact-title">{t('微信联系丁丁','Blake on WeChat')}</h2><img src="{a}wechat-blake.png" alt="{t('微信二维码','WeChat QR code')}"><p>{t('扫码或保存二维码，备注「AI 私教」。请自己检查并粘贴想讨论的部分，网站不会自动发送。','Scan or save this QR code. Mention AI coaching and paste only what you want to discuss. Nothing is sent automatically.')}</p></dialog>
</body></html>
"""
  (root/file).write_text(page)
sitemap=site/'sitemap.xml'
s=sitemap.read_text()
for prefix in ('','en/'):
 for mode in tools:
  loc=base+prefix+url(mode)
  if '<loc>'+loc+'</loc>' not in s:s=s.replace('</urlset>',f'<url><loc>{loc}</loc></url>\n</urlset>')
sitemap.write_text(s)
