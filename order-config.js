/* DEMO ORDERING SETTINGS. Everything in this file is made-up placeholder data for a demonstration.
   None of it is Greedy's real business information. Replace it here when the real numbers are known;
   nothing else in the site needs to change.
   Money is in rupees. Distances are in km. Times are in minutes. */
window.GREEDYS_DEMO={
 demo:true,

 /* bill */
 gst:{rate:.05,label:'GST (5%, placeholder)',onDelivery:false},
 delivery:{baseFee:30,baseKm:3,perKm:8,freeAbove:999,minOrder:199},

 /* estimates: preparation + travel at an average speed, plus a few minutes to hand over.
    Straight-line distance is multiplied by roadFactor to approximate the road distance. */
 eta:{speedKmh:18,handoverMin:5,roadFactor:1.3,spreadMin:10},
 enforceHours:false, /* true = refuse orders while a branch is closed */

 /* the status tracker runs on a fast demo clock: 20 means one real second is 20 demo seconds */
 demoClock:20,

 /* three fictional branches. Placeholder addresses and approximate locality coordinates */
 branches:[
  {id:'vk',name:'Vasant Kunj',address:'Demo address: Block B market, Vasant Kunj, New Delhi 110070',lat:28.5245,lng:77.1585,radiusKm:7,prepMin:15,open:'07:30',close:'23:00',active:true,colour:'#326da7'},
  {id:'dw',name:'Dwarka',address:'Demo address: Sector 12 market, Dwarka, New Delhi 110075',lat:28.5921,lng:77.0460,radiusKm:9,prepMin:18,open:'08:00',close:'23:00',active:true,colour:'#862800'},
  {id:'gg',name:'Gurgaon',address:'Demo address: Sector 62, Golf Course Extension Road, Gurugram 122011',lat:28.4050,lng:77.0960,radiusKm:8,prepMin:16,open:'08:00',close:'22:30',active:true,colour:'#8f5f31'}],

 /* the demo map only knows these PIN codes (approximate centre of each area) */
 pins:{
  '110070':[28.5245,77.1585,'Vasant Kunj, New Delhi'],'110057':[28.5600,77.1600,'Vasant Vihar, New Delhi'],'110067':[28.5400,77.1680,'Munirka, New Delhi'],
  '110037':[28.5480,77.1200,'Mahipalpur, New Delhi'],'110030':[28.5000,77.1800,'Chhattarpur, New Delhi'],'110016':[28.5500,77.2000,'Hauz Khas, New Delhi'],
  '110017':[28.5300,77.2100,'Saket, New Delhi'],'110029':[28.5650,77.2050,'Green Park, New Delhi'],
  '110075':[28.5921,77.0460,'Dwarka Sector 12, New Delhi'],'110078':[28.6080,77.0350,'Dwarka Sector 7, New Delhi'],'110077':[28.5700,77.0500,'Dwarka Sector 22, New Delhi'],
  '110045':[28.5900,77.0900,'Palam, New Delhi'],'110059':[28.6200,77.0600,'Uttam Nagar, New Delhi'],'110058':[28.6200,77.0800,'Janakpuri, New Delhi'],'110061':[28.5400,77.0400,'Bijwasan, New Delhi'],
  '122011':[28.4050,77.0960,'Sector 62, Gurugram'],'122002':[28.4700,77.0900,'DLF Phase 2, Gurugram'],'122003':[28.4500,77.0700,'Sushant Lok, Gurugram'],
  '122018':[28.4100,77.0500,'Sohna Road, Gurugram'],'122001':[28.4600,77.0300,'Old Gurugram'],
  '110001':[28.6300,77.2200,'Connaught Place, New Delhi'],'110092':[28.6400,77.2900,'Preet Vihar, New Delhi'],'201301':[28.5700,77.3200,'Noida']},
 tryPins:[['110070','Vasant Kunj'],['110037','Mahipalpur (two branches)'],['122002','Gurugram'],['110001','Connaught Place (out of range)']],

 /* the printed Bakehouse menu has no prices yet, so the demo uses these */
 bakePrices:{
  'Butter Croissant':160,'Chocolate Croissant':190,'Almond Croissant':220,'Parmesan Cheese Croissant':210,'Pizza Croissant':230,'Cinnamon Rolls':180,
  'Country Sourdough':320,'Whole Wheat Sourdough':340,'Six-grain Sourdough':360,'Roasted Garlic Sourdough':360,'Multigrain':140,'White Loaf':90,'Whole Wheat Loaf':110,
  'Garlic and Oregano':150,'Flavoured Focaccia':260,'Jalapeño Cream Cheese Bun':170,'Pesto Roll':150,'Mexican Puff':120,'Tomato and Cheese Danish':190,
  'Thai Basil Chicken Danish':220,'Cheese Straws (Packet)':180,'Garlic Toastie (Packet)':160,
  'Basque Cheesecake':1650,'Burnt Basque Cheesecake (slice)':330,'Japanese Cheesecake':1200,'Lemon Blueberry Cheesecake':320,'Black Forest Cake':1100,'Black Forest Pastry':180,
  'Truffle Cake':1250,'Truffle Pastry':190,'Banoffee Tart':220,'Tiramisu Jar':290,'Brownie':150,'Chocolate Eclair':160,'Vanilla Eclair':150,'Swiss Roll':380,
  'Carrot and Walnut Tea Cake':420,'Coffee Crumble Tea Cake':420,'Lemon Tea Cake':380,'Marble Tea Cake':380,'Marble Cake (slice)':90,'Nut Tea Cake':450,'Muffin (Pack of 4)':320,
  'Rich Chocolate Cookie':120,'Pecan Coffee Cookie':130,'Oatmeal Cranberry Cookie':110,'Chocolate Diamond Cookie':350,'Vanilla Diamond Cookie':320,'Lemon Madeleine (Pack of 4)':240,
  'Chocolate Yule Log Pastry':240,'Christmas Hat':260,'Christmas Chocolate Croissant':220,'Christmas Pesto Cream Cheese Croissant':230,
  'Christmas Gingerbread Cookies (Pack of 5)':350,'Christmas Special Macarons (Box of 4)':360,'Christmas Special Macarons (Box of 8)':680,'Plum Cake Slice':160},

 /* payments: 'demo' only simulates. A real gateway (Razorpay, Cashfree) is added as another provider in order.js */
 payments:{provider:'demo',methods:[['upi','UPI','Any UPI app'],['card','Credit or debit card','Visa, Mastercard, RuPay'],['netbanking','Net banking','All major banks'],['cod','Cash on delivery','Pay the rider']]},

 /* demo staff screen */
 staff:{passcode:'2468',riders:['Aman (demo rider)','Priya (demo rider)','Rohit (demo rider)']}
};
/* hand the demo prices to the Bakehouse screens: [price, no calories] */
(()=>{const P=window.GREEDYS_DEMO.bakePrices;for(const c of Object.values(window.BAKE||{}))for(const b of c.list)if(P[b.n]&&!b.any)b.any=[P[b.n],null],b.demoPrice=1})();
