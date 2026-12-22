/* The Bakehouse, shown on the same screen as the food (food.js).
   There is no printed Bakehouse price list yet. To add one, give a bake  any:[price, calories]  and it shows up everywhere.
   p = photo number (img/b/<p>.webp), draw = drawn, no photo yet   at = cafes that have it: v Vasant Kunj, d Dwarka, g Gurgaon
   c = colour set below   word = giant word   dial = name on the arc   x = the two loose pieces   line = ours, not the cafe's */
window.BAKE=(()=>{
const N='#143a63',C='#fff6e6',P={
 butter:[['#fff0a8','#ffd24d','#f6b02c'],N,'#fffbe9'],apricot:[['#ffd9a0','#ffb053','#f59434'],N,'#fff3df'],cream:[['#fff2dc','#f7d9a8','#ecbd7c'],N,'#fffaf0'],lemon:[['#fff6a8','#ffe14d','#fbc522'],N,'#fffde8'],
 sky:[['#d5ebf6','#9ccbe8','#74aed6'],N,'#f6fcff'],pink:[['#fbd5df','#f3a8bd','#ec90a9'],N,'#fff5f8'],lilac:[['#ece4fb','#cdbdf0','#b09ae2'],N,'#fbf8ff'],
 blue:[['#7fb4e6','#326da7','#173f6b'],C,'#e3f1fb'],teal:[['#7fc6b8','#2a746d','#124843'],C,'#dff6f0'],green:[['#9ccf6a','#3d7a37','#1f4d22'],C,'#ecf8da'],
 red:[['#ff6a4a','#c42712','#7c120a'],C,'#ffddcf'],wine:[['#d0506c','#8f1f3c','#4a0c1f'],C,'#ffdbe3'],burnt:[['#ffa25c','#c9480b','#8a2b06'],C,'#ffe3cc'],tan:[['#e2b483','#a35e26','#6b390d'],C,'#ffe9cc'],choc:[['#a8683f','#6e3a1d','#2c1206'],C,'#f6dcc0']};
const b=(n,word,dial,p,at,c,x,line,more)=>({n,word,dial,...(typeof p==='number'?{p}:{draw:p}),at,x,line,bg:P[c][0],ink:P[c][1],w:P[c][2],...more});
return{
 'croissants':{n:'Croissants',list:[
  b('Butter Croissant','butter','Butter',74,'dg','sky',['croissant','berries'],'Layers and layers of butter. Best while it still crackles.'),
  b('Chocolate Croissant','chocolate','Chocolate',75,'vg','choc',['shard','croissant'],'A glossy croissant with chocolate waiting in the middle.'),
  b('Almond Croissant','almond','Almond',73,'vg','butter',['almond','croissant'],'Buried in cream and toasted, flaked almonds.'),
  b('Parmesan Cheese Croissant','parmesan','Parmesan cheese',79,'g','burnt',['croissant','basil'],'Savoury, golden and crusted with parmesan.'),
  b('Pizza Croissant','pizza','Pizza',81,'dg','red',['tomato','basil'],'Croissant dough that thinks it is a pizza, with a pot of sauce.'),
  b('Cinnamon Rolls','cinnamon','Cinnamon rolls',76,'g','tan',['loaf','almond'],'Soft, squidgy and iced right to the edges.')]},
 'breads-savoury-bakes':{n:'Breads & Savoury Bakes',list:[
  b('Country Sourdough','country','Country sourdough',84,'vdg','blue',['loaf','toast'],'Slow-fermented, with a proper crust and one good scar.'),
  b('Whole Wheat Sourdough','sourdough','Whole wheat sourdough',91,'vdg','tan',['toast','loaf'],'Nutty whole wheat, scored by hand like a leaf.'),
  b('Six-grain Sourdough','six grain','Six-grain sourdough',88,'vdg','green',['loaf','almond'],'Six grains, a chewy crumb and a seeded coat.'),
  b('Roasted Garlic Sourdough','garlic','Roasted garlic',87,'vdg','burnt',['toastie','loaf'],'Whole cloves of roasted garlic baked into the loaf.'),
  b('Multigrain','multigrain','Multigrain',86,'vd','teal',['toast','loaf'],'A soft sandwich loaf under a crust of oats and seeds.'),
  b('White Loaf','white loaf','White loaf',89,'g','sky',['toast','loaf'],'The classic. Soft, square and made for toast.'),
  b('Whole Wheat Loaf','wheat','Whole wheat loaf',90,'dg','cream',['loaf','toast'],'Everyday whole wheat with a dusting of flour.'),
  b('Garlic and Oregano','oregano','Garlic and oregano',85,'v','green',['basil','toastie'],'A herby loaf that makes the whole kitchen smell good.'),
  b('Flavoured Focaccia','focaccia','Focaccia','focaccia','g','butter',['tomato','basil'],'Dimpled, oily in the best way, and different every so often.'),
  b('Jalapeño Cream Cheese Bun','jalapeño','Jalapeño bun',77,'dg','lemon',['basil','loaf'],'Split open, stuffed with cream cheese and jalapeño.'),
  b('Pesto Roll','pesto','Pesto roll',80,'g','cream',['basil','almond'],'As much green pesto on top as a roll can hold.'),
  b('Mexican Puff','mexican','Mexican puff',78,'g','red',['chip','tomato'],'Flaky puff pastry with a spiced filling.'),
  b('Tomato and Cheese Danish','tomato','Tomato and cheese',83,'dg','wine',['tomato','basil'],'For people who skip dessert. Tomatoes, cheese, crisp layers.'),
  b('Thai Basil Chicken Danish','thai basil','Thai basil chicken',82,'dg','teal',['basil','tomato'],'Thai basil chicken sitting in a buttery pastry nest.'),
  b('Cheese Straws (Packet)','cheese','Cheese straws',107,'vdg','apricot',['toastie','chip'],'Twisted, crisp and gone before you get home.'),
  b('Garlic Toastie (Packet)','toastie','Garlic toastie',110,'vdg','blue',['toastie','basil'],'Thin garlic toasts, twice as crunchy as they look.')]},
 'cakes-desserts':{n:'Cakes & Desserts',list:[
  b('Basque Cheesecake','basque','Basque cheesecake',93,'vd','sky',['almond','cookie2'],'Burnt on top, soft in the middle. The whole cake.'),
  b('Burnt Basque Cheesecake (slice)','burnt','Burnt Basque slice',97,'dg','choc',['almond','cookie2'],'The same burnt top and soft middle, one slice at a time.'),
  b('Japanese Cheesecake','japanese','Japanese cheesecake',99,'g','lilac',['madeleine','berries'],'Light, wobbly and tied up with a ribbon.'),
  b('Lemon Blueberry Cheesecake','blueberry','Lemon blueberry',100,'d','lemon',['berries','madeleine'],'Sharp lemon over blueberry, on a biscuit base.'),
  b('Black Forest Cake','black forest','Black Forest cake',94,'dg','wine',['cherry','shard'],'Chocolate, cream and cherries, walled in with more chocolate.'),
  b('Black Forest Pastry','cherry','Black Forest pastry',95,'dg','pink',['cherry','shard'],'A tall slice of the big one, cherry included.'),
  b('Truffle Cake','truffle','Truffle cake',103,'d','burnt',['truffle','shard'],'Mirror-smooth chocolate all the way round.'),
  b('Truffle Pastry','truffle','Truffle pastry',104,'vdg','cream',['truffle','shard'],'Three dark layers under a glossy lid.'),
  b('Banoffee Tart','banoffee','Banoffee tart',92,'d','butter',['almond','cookie2'],'Banana, toffee and a cloud of cream in a crisp shell.'),
  b('Tiramisu Jar','tiramisu','Tiramisu jar',102,'dg','tan',['bean','truffle'],'Dusted, layered and hard to share.'),
  b('Brownie','brownie','Brownie',96,'vdg','pink',['brownie','shard'],'Dense, fudgy and finished with nuts and chocolate.'),
  b('Chocolate Eclair','eclair','Chocolate eclair',98,'dg','teal',['shard','truffle'],'Choux, chocolate cream and shards of chocolate on top.'),
  b('Vanilla Eclair','vanilla','Vanilla eclair',105,'vdg','blue',['almond','madeleine'],'Crisp choux under a ripple of vanilla cream.'),
  b('Swiss Roll','swiss roll','Swiss roll',101,'dg','apricot',['madeleine','almond'],'A soft sponge, rolled around cream.'),
  b('Carrot and Walnut Tea Cake','carrot','Carrot and walnut',106,'d','green',['almond','muffin'],'A moist carrot loaf under a crust of walnuts.'),
  b('Coffee Crumble Tea Cake','coffee','Coffee crumble',109,'vd','cream',['bean','cookie2'],'Coffee cake with a crunchy crumble roof.'),
  b('Lemon Tea Cake','lemon','Lemon tea cake',112,'d','lemon',['madeleine','almond'],'Bright lemon sponge with a sugary glaze.'),
  b('Marble Tea Cake','marble','Marble tea cake',114,'vdg','choc',['shard','muffin2'],'Vanilla and chocolate, swirled and never quite the same twice.'),
  b('Marble Cake (slice)','swirl','Marble slice',113,'v','sky',['shard','muffin'],'One thick slice of the swirl.'),
  b('Nut Tea Cake','nutty','Nut tea cake',116,'vd','tan',['almond','cookie2'],'A buttery loaf packed and topped with nuts.'),
  b('Muffin (Pack of 4)','muffins','Muffins',115,'vg','butter',['muffin','muffin2'],'Four in a pack. Two chocolate, two golden.')]},
 'cookies':{n:'Cookies',list:[
  b('Rich Chocolate Cookie','chocolate','Rich chocolate',119,'vdg','pink',['cookie','shard'],'Cracked on top, fudgy underneath, a little salty.'),
  b('Pecan Coffee Cookie','pecan','Pecan coffee',118,'dg','sky',['cookie2','bean'],'Toasted pecans and coffee in one big, craggy cookie.'),
  b('Oatmeal Cranberry Cookie','oatmeal','Oatmeal cranberry',117,'vdg','wine',['cookie2','almond'],'Chewy oats with sharp little cranberries.'),
  b('Chocolate Diamond Cookie','diamond','Chocolate diamond',108,'g','butter',['cookie','truffle'],'Crisp, dark chocolate shortbreads in a box to keep.'),
  b('Vanilla Diamond Cookie','vanilla','Vanilla diamond',120,'vdg','blue',['cookie2','almond'],'Buttery vanilla shortbreads, stacked in a clear box.'),
  b('Lemon Madeleine (Pack of 4)','madeleine','Lemon madeleine',111,'vg','teal',['madeleine','berries'],'Little shell-shaped lemon cakes. Made for dunking.')]},
 'christmas-specials':{n:'Christmas Specials',list:[
  b('Chocolate Yule Log Pastry','yule log','Yule log',1,'dg','red',['snowflake','truffle'],'A chocolate log with a snowflake and a golden bell.'),
  b('Christmas Hat','santa hat','Christmas hat',4,'dg','green',['mitten','snowflake'],'A red velvet-smooth dome, trimmed and topped like Santa’s own.'),
  b('Christmas Chocolate Croissant','festive','Chocolate croissant',2,'vdg','cream',['snowflake','croissant'],'Red and gold layers twisted up into a little tree.'),
  b('Christmas Pesto Cream Cheese Croissant','tree','Pesto cream cheese',5,'vdg','wine',['basil','snowflake'],'A savoury Christmas tree of pesto and cream cheese.'),
  b('Christmas Gingerbread Cookies (Pack of 5)','gingerbread','Gingerbread',3,'dg','teal',['snowflake','mitten'],'Iced houses, mittens and snowflakes. Five in a pack.'),
  b('Christmas Special Macarons (Box of 4)','macarons','Macarons, box of 4',6,'vdg','sky',['macred','macgreen'],'Four festive macarons in Christmas colours.'),
  b('Christmas Special Macarons (Box of 8)','macarons','Macarons, box of 8',7,'dg','pink',['macorange','macred'],'The same four, twice. Still not enough.'),
  b('Plum Cake Slice','plum cake','Plum cake',8,'g','tan',['mitten','almond'],'Dark, fruity and dusted with sugar.')]}
}})();
