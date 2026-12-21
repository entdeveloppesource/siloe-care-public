function num(v, name, min=0) { if(typeof v!=="number"||!Number.isFinite(v)||v<min) throw new Error(name+" doit être un nombre valide ≥ "+min); return v; }

function unitEconomics(o) {
 const revenue=num(o.revenue,"Recette HT"), cost=num(o.product,"Produit")+num(o.packaging,"Emballage")+num(o.shipping,"Expédition")+num(o.payment,"Paiement")+num(o.other,"Autres coûts variables");
 const cac=num(o.cac,"CAC"), contribution=revenue-cost-cac, preAds=revenue-cost;
 return {preAds, breakEvenCac:Math.max(0,preAds), contribution, marginRate:revenue===0?null:contribution/revenue*100, breakEvenOrders:contribution>0?Math.ceil(num(o.fixed,"Charges fixes")/contribution):null};
}

function acquisition(o) {
 const spend=num(o.spend,"Dépenses publicitaires"), customers=num(o.customers,"Nouveaux clients"), sales=num(o.sales,"Ventes attribuées HT");
 if(!Number.isInteger(customers)) throw new Error("Nouveaux clients : nombre entier requis");
 return {cac:customers?spend/customers:null,roas:spend?sales/spend:null};
}

function stock(o) {
 const onHand=num(o.onHand,"Stock disponible"), incoming=num(o.incoming,"Réceptions attendues"), daily=num(o.daily,"Ventes / jour"), lead=num(o.lead,"Délai"), buffer=num(o.buffer,"Jours de sécurité"), horizon=num(o.horizon,"Horizon de couverture");
 if(!Number.isInteger(onHand)||!Number.isInteger(incoming)) throw new Error("Stocks : unités entières requises");
 const position=onHand+incoming, threshold=Math.ceil(daily*(lead+buffer));
 return {position,threshold,coverageDays:daily?onHand/daily:null,reorder:Math.max(0,Math.ceil(daily*(lead+buffer+horizon))-position),alert:daily>0&&position<=threshold, physicalAlert:daily>0&&onHand<=threshold};
}

function inventoryReport(csv) {
 const rows=csv.trim().split(/\r?\n/); const header="sku;stock;entrant;ventes_jour;delai_jours;securite_jours;couverture_jours";
 if(rows.shift()?.trim()!==header) throw new Error("En-tête attendu : "+header);
 const seen=new Set();
 return rows.filter(x=>x.trim()).map((line,i)=>{
  const cells=line.split(";").map(s=>s.trim()); if(cells.length!==7||!cells[0]||cells.slice(1).some(x=>!/^\d+(?:[.,]\d+)?$/.test(x))) throw new Error("Ligne "+(i+2)+" invalide");
  const [sku,...rest]=cells;if(seen.has(sku))throw new Error("SKU dupliqué : "+sku);seen.add(sku);
  const [onHand,incoming,daily,lead,buffer,horizon]=rest.map(x=>Number(x.replace(",",".")));
  return {sku,...stock({onHand,incoming,daily,lead,buffer,horizon})};
 });
}

const CommerceToolkit = Object.freeze({unitEconomics, acquisition, stock, inventoryReport});
if (typeof module !== 'undefined') module.exports = CommerceToolkit;
