const FLAGS=[
{name:"INDIA",draw:s=>s.innerHTML=`<rect width="100%" height="33%" y="0" fill="#FF9933"/><rect width="100%" height="33%" y="33%" fill="white"/><rect width="100%" height="34%" y="66%" fill="#138808"/><circle cx="130" cy="80" r="18" stroke="#000080" stroke-width="3" fill="none"/>`},
{name:"USA",draw:s=>s.innerHTML=`<rect width="100%" height="100%" fill="#B22234"/>${Array.from({length:6},(_,i)=>`<rect y="${i*26+13}" width="100%" height="13" fill="white"/>`).join("")}<rect width="40%" height="53%" fill="#3C3B6E"/>`},
{name:"UK",draw:s=>s.innerHTML=`<rect width="100%" height="100%" fill="#012169"/><rect x="110" width="40" height="160" fill="white"/><rect y="60" width="260" height="40" fill="white"/><rect x="118" width="24" height="160" fill="#C8102E"/><rect y="68" width="260" height="24" fill="#C8102E"/>`},
{name:"JAPAN",draw:s=>s.innerHTML=`<rect width="100%" height="100%" fill="white"/><circle cx="130" cy="80" r="35" fill="#BC002D"/>`},
{name:"CHINA",draw:s=>s.innerHTML=`<rect width="100%" height="100%" fill="#DE2910"/><circle cx="45" cy="35" r="12" fill="#FFDE00"/>`},
{name:"FRANCE",draw:s=>s.innerHTML=`<rect width="33%" height="100%" x="0" fill="#0055A4"/><rect width="34%" height="100%" x="33%" fill="white"/><rect width="33%" height="100%" x="67%" fill="#EF4135"/>`},
{name:"GERMANY",draw:s=>s.innerHTML=`<rect width="100%" height="33%" fill="black"/><rect y="33%" width="100%" height="33%" fill="#DD0000"/><rect y="66%" width="100%" height="34%" fill="#FFCE00"/>`},
{name:"ITALY",draw:s=>s.innerHTML=`<rect width="33%" height="100%" fill="#009246"/><rect x="33%" width="34%" height="100%" fill="white"/><rect x="67%" width="33%" height="100%" fill="#CE2B37"/>`},
{name:"SPAIN",draw:s=>s.innerHTML=`<rect width="100%" height="25%" fill="#AA151B"/><rect y="25%" width="100%" height="50%" fill="#F1BF00"/><rect y="75%" width="100%" height="25%" fill="#AA151B"/>`},
{name:"BRAZIL",draw:s=>s.innerHTML=`<rect width="100%" height="100%" fill="#009C3B"/><polygon points="130,30 220,80 130,130 40,80" fill="#FFDF00"/><circle cx="130" cy="80" r="25" fill="#002776"/>`},
{name:"CANADA",draw:s=>s.innerHTML=`<rect width="25%" height="100%" fill="#FF0000"/><rect x="25%" width="50%" height="100%" fill="white"/><rect x="75%" width="25%" height="100%" fill="#FF0000"/>`},
{name:"RUSSIA",draw:s=>s.innerHTML=`<rect width="100%" height="33%" fill="white"/><rect y="33%" width="100%" height="33%" fill="#0039A6"/><rect y="66%" width="100%" height="34%" fill="#D52B1E"/>`},
{name:"NEPAL",draw:s=>s.innerHTML=`<polygon points="0,0 120,60 0,120" fill="#DC143C"/><polygon points="0,120 160,80 0,160" fill="#DC143C"/><polygon points="0,0 120,60 0,120" fill="none" stroke="#003893" stroke-width="6"/><polygon points="0,120 160,80 0,160" fill="none" stroke="#003893" stroke-width="6"/>`},
{name:"BANGLADESH",draw:s=>s.innerHTML=`<rect width="100%" height="100%" fill="#006A4E"/><circle cx="140" cy="80" r="30" fill="#F42A41"/>`},
{name:"AUSTRALIA",draw:s=>s.innerHTML=`<rect width="100%" height="100%" fill="#012169"/><circle cx="180" cy="90" r="10" fill="white"/>`}
];
