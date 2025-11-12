export function haversineMeters(lat1, lon1, lat2, lon2){
  const toRad = (v)=> (v*Math.PI)/180;
  const R = 6371000;
  const dLat = toRad(lat2-lat1);
  const dLon = toRad(lon2-lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  const c = 2*Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R*c;
}

export function withinRadius(lat1, lon1, lat2, lon2, radius){
  return haversineMeters(lat1,lon1,lat2,lon2) <= radius;
}

export function getCurrentPosition(){
  return new Promise((resolve, reject)=>{
    if(!('geolocation' in navigator)){
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition((pos)=>{
      const { latitude, longitude } = pos.coords;
      resolve({ latitude, longitude });
    }, (err)=> reject(err), { enableHighAccuracy:true, timeout:10000, maximumAge:0 });
  });
}
