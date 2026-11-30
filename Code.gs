// Google Apps Script: vincula este proyecto a una hoja de cálculo y despliega como Aplicación web.
const SPREADSHEET_ID = "1lE_NmllA1mhia6yQemFGtxawifzq2WNIx7SkCuIKQFA";
const TAB = "Inscripciones";
const HEADERS = ["Fecha","Persona de contacto","Email","Teléfono","Familia o grupo","Componente del equipo","Alergias/intolerancias","Detalle alergias/intolerancias","Accesibilidad","Información alojamiento","Días en Elche","Canción que no puede faltar","Otra información"];
function doPost(e){
  try{
    const d=JSON.parse(e.postData.contents);
    if(!d.contactName || !Array.isArray(d.guests) || !d.guests.length) throw new Error("Formulario incompleto");
    const ss=SpreadsheetApp.openById(SPREADSHEET_ID);
    let sh=ss.getSheetByName(TAB);if(!sh)sh=ss.insertSheet(TAB);
    if(sh.getLastRow()===0){sh.appendRow(HEADERS);sh.setFrozenRows(1);}
    const now=new Date();
    const rows=d.guests.map(g=>[now,d.contactName||"",d.email||"",d.phone||"",d.groupName||"",g.fullName||"",g.diet||"",g.dietDetails||"",g.accessibility||"",g.accommodation||"",g.stayDays||"",g.song||"",g.notes||""]);
    sh.getRange(sh.getLastRow()+1,1,rows.length,HEADERS.length).setValues(rows);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  }catch(err){
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}
