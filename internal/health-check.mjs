// Offline reusable check logic only. No Muse access, unattended monitoring, or automatic fixes.
export function inspectAssistant(snapshot){
 const findings=[];
 for(const r of snapshot.routines||[])if(r.expectedRunAt&&(!r.lastRunAt||Date.parse(r.lastRunAt)<Date.parse(r.expectedRunAt)))findings.push({type:'routine',id:r.id,message:'A routine may have missed its expected run.'});
 for(const i of snapshot.integrations||[])if(i.status!=='ok')findings.push({type:'integration',id:i.id,message:'A connection needs review.'});
 for(const t of snapshot.trackers||[])if(t.reportedTotal!==t.sourceTotal)findings.push({type:'tracker',id:t.id,message:'Tracker and report totals differ.'});
 for(const [k,v] of Object.entries(snapshot.preferences||{}))if(snapshot.appliedPreferences?.[k]!==v)findings.push({type:'preference',id:k,message:'A saved preference may not be applied.'});
 for(const m of snapshot.mistakes||[])if(m.count>1)findings.push({type:'recurring',id:m.id,message:'A recurring mistake needs attention.'});
 return {findings,summary:findings.length?`${findings.length} items need review.`:'No issues found in the supplied records. This is not a guarantee.',maintenancePerformed:false};
}
