import re,json,subprocess,sys
p='index.html'
h=open(p,encoding='utf-8').read()
js=re.search(r'const T = (\{.*?\n\}\});',h,re.S).group(1)
T=json.loads(subprocess.check_output(['node','-e','const T='+js+';console.log(JSON.stringify(T.id))']))
n=0
def rep(m):
    global n
    k=m.group(3)
    if k not in T: return m.group(0)
    n+=1
    return m.group(1)+T[k].replace('&','&amp;')+m.group(5)
h=re.sub(r'(<(\w+)\b[^>]*data-i18n="(\w+)"[^>]*>)(.*?)(</\2>)',rep,h,flags=re.S)
open(p,'w',encoding='utf-8').write(h)
print('synced',n)
