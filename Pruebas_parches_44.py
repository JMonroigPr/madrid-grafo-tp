"""Verificaciones específicas de Madrid 4.4. Ejecutar junto al HTML."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,json
base=Path(__file__).parent
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 p=b.new_page(viewport=dict(width=1440,height=900))
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.route('http://localhost/**',lambda r:r.fulfill(path=base/'Madrid_v4.4.html',content_type='text/html'))
 p.goto('http://localhost/')
 p.set_default_timeout(10000)
 p.wait_for_selector('body[data-ready43]',state='attached')
 def test(title,script):
  assert p.evaluate('()=>{'+script+'}'),(title,errors)
  print('OK',title)
 test('Plantilla y coordenadas',"""return scenarios.every(s=>topologyOK(s.model)&&s.model.routes.every(r=>r.stops.every(i=>projectPoint42(i))))&&rBy('L11').stops.length===7&&rBy('C5').stops.join().includes('atocha,mendez,doce')&&rBy('L11').stops.join().includes('metro187,sf11,carabanchel')&&rBy('C8s').stops.at(-1)==='escorial'&&rBy('C8b').stops.at(-1)==='chamartin'""")
 test('Validación de entrada',"""for(const mutate of [d=>d.format='madrid-v9',d=>d.planning.coords.sol=[-90,90],d=>d.scenarios[0].model.walk41=[['sol','ausente',2]],d=>d.scenarios[0].model.ops4={C5:{start:'19:00',end:'13:00',off:10,peak:5,speed:30,seats:150}}]){const d=clone(project());mutate(d);try{readProject(d);return false}catch{}}return true""")
 p.click('#projects43');p.fill('#note43','Mi borrador');p.keyboard.press('Escape')
 p.evaluate('()=>queue43')
 p.reload();p.wait_for_selector('body[data-ready43]',state='attached')
 test('Notas tras Escape y recarga',"return meta43.notes==='Mi borrador'")
 p.click('#plan4');p.click('[data-page="5"]')
 with p.expect_download() as job:p.click('#csv4')
 p.set_input_files('#coords4',dict(name='base.csv',mimeType='text/csv',buffer=job.value.path().read_bytes()))
 p.wait_for_function("document.querySelector('#mContent').textContent.includes('Sin cambios')")
 test('CSV intacto mantiene fuentes',"""return !Object.keys(planning.coords).length&&document.querySelector('[data-edit4=sf11]').closest('tr').innerText.includes('CRTM Metro')&&document.querySelector('[data-edit4=canaveral]').closest('tr').innerText.includes('Aproximada')""")
 p.once('dialog',lambda d:d.accept())
 p.set_input_files('#coords4',dict(name='cambios.csv',mimeType='text/csv',buffer=b'id;lat;lon\nsol;40.42;-3.7\n'))
 p.wait_for_selector('#undoCoords431')
 test('Excepción manual',"""return planning.coords.sol[0]===40.42&&!!planning.geoDates.sol""")
 p.click('#undoCoords431')
 test('Deshacer lote',"""return !planning.coords.sol&&!planning.geoDates.sol""")
 p.click('#leave4')
 p.evaluate('connect()');p.select_option('#linePick','C5');p.select_option('#segment',index=0);p.select_option('#dest','');p.fill('#newName','Ensayo 431');p.click('#modalConfirm')
 p.click('#missing431')
 p.fill('#lat4','40.32');p.fill('#lon4','-3.77');p.click('#apply4')
 test('Aviso y reparación de C5',"""return $('missing431').hidden&&projectPoint42(Object.values(model.nodes).find(n=>n.name==='Ensayo 431').id)!=null""")
 p.click('#leave4');p.click('#publish');p.check('#heading');p.fill('#caption','Estudio anterior');p.click('#leave')
 p.click('#projects43');p.click('#new43');p.fill('#answer43','Proyecto limpio');p.click('#form43 [type=submit]');p.wait_for_selector('#hub43',state='hidden')
 p.click('#publish')
 test('Sin arrastre de estilos',"""return !$('heading').checked&&!$('caption').value&&!$('sheet').textContent.includes('Estudio anterior')""")
 p.click('#leave')
 p.evaluate('manageScene()');p.click('#base431');p.click('#modalConfirm')
 test('Referencia independiente',"""return scenarios.length===3&&active===2&&topologyOK()""")
 assert not errors,errors
 b.close()
