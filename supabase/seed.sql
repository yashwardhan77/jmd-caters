-- =========================================================================
-- JMD Events & Caters: starting content.
-- Run once on a fresh database, after the migrations.
-- Package and stall photos start empty (none shown) until real photos are
-- uploaded in the admin console. Reviews start empty: add real ones in admin.
-- =========================================================================

insert into public.settings (
  id, name, short_name, tagline, address, city, state, pincode, email, business_hours,
  primary_phone, primary_whatsapp, contacts, service_areas, event_types,
  experience_years, events_completed, rating, reviews_count
) values (
  1, 'JMD Events & Caters', 'JMD Caters', 'Pure veg catering for weddings and functions',
  'Housing Board Colony, Jhalawar, Rajasthan 326001', 'Jhalawar', 'Rajasthan', '326001',
  'jmdcatersjhalawar@gmail.com', '8:00 AM – 10:30 PM, all 7 days',
  '+91 85297 17845', '918529717845',
  '[{"name":"Himmat Singh Hada","role":"Founder · Operations","phone":"+91 97722 31100","phoneRaw":"9772231100","whatsapp":"919772231100","bio":"Looks after the kitchen setup, staff and timing on the day of the event, so the food is ready when your guests are."},{"name":"Vijay Singh Hada","role":"Co-founder · Bookings & menus","phone":"+91 85297 17845","phoneRaw":"8529717845","whatsapp":"918529717845","bio":"Usually your first call. Vijay Singh sits with families to plan the menu, guest count and budget, and stays in touch until the event."},{"name":"Ajay Singh Khinchi","role":"Co-founder · Kitchen & counters","phone":"+91 72328 24480","phoneRaw":"7232824480","whatsapp":"917232824480","bio":"Runs the cooking and the live counters, and checks taste and quality before anything goes out to guests."}]'::jsonb,
  '["Jhalawar","Jhalrapatan","Kota","Bundi","Baran","Aklera","Bhawani Mandi","Pirawa","Ramganj Mandi"]'::jsonb,
  '["Wedding / Reception","Engagement / Sangeet / Mehendi","Birthday / Anniversary","Griha Pravesh / Religious function","Office / Corporate event","Other"]'::jsonb,
  15, '850+', '', ''
)
on conflict (id) do nothing;

-- ---------- packages ----------
insert into public.packages (name, tagline, price_per_plate, min_guests, category, image_url, is_popular, is_royal, sort_order, features, courses) values
('Silver Buffet', 'For birthdays, anniversaries and smaller functions', 450, 100, 'birthday', '', false, false, 1,
  '["Welcome drink and 2 starters","2 paneer / seasonal sabzi","Dal tadka and jeera rice","Tandoori roti and naan","Chaat counter","1 sweet and ice cream","Buffet setup and serving staff"]'::jsonb,
  '[{"category":"Welcome drink & starters","items":["Mint lemonade","Hara bhara kebab","Paneer fingers","Tomato soup"]},{"category":"Main course","items":["Paneer butter masala","Mix veg","Dal fry","Jeera rice","Butter naan, tandoori roti","Boondi raita"]},{"category":"Salad & sides","items":["Green salad","Papad","Chutney and achar"]},{"category":"Sweets","items":["Gulab jamun","Vanilla ice cream"]}]'::jsonb),
('Dal Baati Churma Special', 'Traditional Rajasthani menu, cooked in desi ghee', 550, 100, 'traditional', '', false, true, 2,
  '["Cooked in desi ghee","Plain and masala baati","Panchmel dal and 3 kinds of churma","Gatte ki sabzi and ker sangri","Lahsun chutney, mirchi kutta, mirchi vada","Thali or buffet serving"]'::jsonb,
  '[{"category":"Welcome","items":["Masala chhachh","Mirchi vada","Moong dal kachori"]},{"category":"Main course","items":["Desi ghee baati (plain and masala)","Panchmel dal","Churma (mawa, besan, gulab)","Ker sangri","Gatte ki sabzi","Kadhi pakoda","Jeera rice"]},{"category":"Chutney & sides","items":["Lahsun chutney","Mirchi kutta","Papad mangodi","Bikaneri papad"]},{"category":"Sweets","items":["Moong dal halwa","Ghevar","Balushahi"]}]'::jsonb),
('Wedding Gold', 'Our most booked wedding and reception menu', 650, 150, 'wedding', '', true, false, 3,
  '["2 welcome drinks and 4 starters","Paneer lababdar and malai kofta","Dal makhani","Kashmiri pulao","2 live counters (chaat + pasta or tandoor)","3 sweets including kulfi","Uniformed serving staff"]'::jsonb,
  '[{"category":"Welcome drinks","items":["Blue lagoon","Kesariya thandai","Hot badam milk"]},{"category":"Starters","items":["Paneer tikka","Cheese corn balls","Veg spring roll","Crispy corn"]},{"category":"Live counters","items":["Pani puri (5 flavours)","Dahi bhalla papdi chaat","Pasta counter"]},{"category":"Main course","items":["Shahi paneer / paneer lababdar","Malai kofta","Dum aloo","Dal makhani","Kashmiri pulao","Butter naan, laccha paratha, missi roti"]},{"category":"Sweets","items":["Rasmalai","Jalebi rabri","Matka kulfi"]}]'::jsonb),
('Wedding Premium', 'A bigger spread for large weddings', 950, 200, 'wedding', '', false, true, 4,
  '["55+ dishes","4 live counters","Pizza-pasta, dosa and tandoor counters","Paneer, mushroom and soya chaap dishes","6 sweets","Table service for family guests","Menu stands and flowers at the counters"]'::jsonb,
  '[{"category":"Welcome drinks","items":["Virgin mojito","Strawberry mocktail","Kesar badam kheer shots","Fruit punch"]},{"category":"Starters","items":["Paneer malai tikka","Tandoori stuffed mushroom","Honey chilli potato","Cheese jalapeño poppers","Hara bhara kebab"]},{"category":"Live counters","items":["Chaat (pani puri, sev puri, aloo tikki)","Pizza and pasta","Tandoor roti and naan","Dosa"]},{"category":"Main course","items":["Paneer pasanda","Kaju curry","Soya chaap masala","Dal bukhara","Veg biryani with mirchi salan","Assorted breads"]},{"category":"Sweets","items":["Moong dal halwa","Rasmalai","Live jalebi with rabri","Brownie with ice cream","Kaju katli","Paan shots"]}]'::jsonb);

-- ---------- live counters (a price makes the counter an add-on in the cost estimator) ----------
insert into public.live_counters (title, description, price_per_plate, image_url, popular, sort_order, items) values
('Chaat Counter', 'Made fresh at the counter in front of your guests.', 60, '', true, 1, '["Pani puri with 5 flavoured waters","Aloo tikki with chhole","Dahi bhalla and papdi chaat","Pav bhaji","Matar kulcha"]'::jsonb),
('Pasta & Pizza Counter', 'Pasta cooked to order in three sauces, with mini pizzas.', 50, '', false, 2, '["White sauce pasta","Red sauce pasta","Pink sauce pasta","Garlic bread","Mini pizza"]'::jsonb),
('Live Dal Baati', 'Baati baked on site and served hot with dal and churma.', null, '', true, 3, '["Plain and masala baati","Panchmel dal","Mawa and gulab churma","Kadhi and mirchi kutta"]'::jsonb),
('Sweets Counter', 'Hot sweets, rasmalai and kulfi in one place.', null, '', false, 4, '["Jalebi with rabri","Rasmalai","Moong dal halwa","Gulab jamun","Kulfi and ice cream"]'::jsonb),
('Live Jalebi & Rabri', 'Thin jalebi fried on the spot, served with rabri.', 45, '', false, 5, '["Jalebi","Rabri"]'::jsonb),
('Tandoor Counter', 'Paneer and chaap tikka straight from the tandoor.', 65, '', false, 6, '["Paneer tikka","Stuffed mushroom","Soya chaap tikka"]'::jsonb),
('Mocktail Counter', 'Drinks mixed at the counter.', 40, '', false, 7, '["Virgin mojito","Blue lagoon","Kesariya thandai"]'::jsonb),
('Paan Counter', 'Paan made to order after the meal.', 20, '', false, 8, '["Meetha paan","Chocolate paan","Mukhwas"]'::jsonb);

-- ---------- gallery (placeholder photos: replace with real event photos in admin) ----------
insert into public.gallery (title, category, image_url, description, featured, sort_order) values
('Wedding buffet', 'wedding', '/images/hero_wedding_catering.jpg', 'Buffet counters with brass serving dishes.', true, 1),
('Rajasthani thali', 'buffet', '/images/rajasthani_royal_feast.jpg', 'Dal baati churma, gatte and ker sangri.', true, 2),
('Chaat counter', 'live-counters', '/images/live_chaat_counter.jpg', 'Pani puri, dahi bhalla and tikki made at the counter.', true, 3),
('Sweets', 'desserts', '/images/royal_dessert_spread.jpg', 'Rasmalai, jalebi rabri, halwa and kaju katli.', false, 4),
('Evening lawn setup', 'outdoor', '/images/outdoor_lawn_banquet.jpg', 'Dinner tables and food counters on a lawn.', false, 5);

-- ---------- FAQs ----------
insert into public.faqs (question, answer, sort_order) values
('How early should we book?', 'For weddings and popular muhurat dates, 1–3 months ahead. For smaller functions, 1–2 weeks is usually enough. Call us to check if your date is free.', 1),
('Do you cater outside Jhalawar?', 'Yes. We cater in Jhalrapatan, Kota, Bundi, Baran, Bhawani Mandi, Ramganj Mandi and nearby towns. For places farther away, call us and we will tell you what is possible.', 2),
('Can we change the menu?', 'Yes. The packages are a starting point. You can swap dishes and add or remove live counters, and we give you a per-plate price for the final menu.', 3),
('Is everything vegetarian?', 'Yes, we cook only vegetarian food. We use branded oil and desi ghee and RO water for cooking, and our kitchen staff wear caps, gloves and aprons.', 4),
('What is the minimum number of guests?', 'We take functions from 50 guests. Each package shows its own minimum; for smaller numbers we make a custom menu.', 5),
('Can we taste the food before booking?', 'For weddings and functions of 300 or more guests, we arrange a tasting at our kitchen by appointment.', 6);
