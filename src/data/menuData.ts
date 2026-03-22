import { MenuItem } from '../types';

/**
 * Menu items for Just Delish.
 *
 * NOTE: Some items share the same image because unique photos aren't available
 * for every dish yet. Duplicated image paths are intentional for now — consider
 * replacing with distinct photos as they become available.
 *
 * Shared images (by hash prefix):
 *   e847... (amala) → amala-ewedu-gbegiri-assorted, amala-ewedu-gbegiri, amala-two-wraps
 *   1161... (fried rice) → fried-rice-1-pack, fried-rice-chicken-salad, fried-rice-chicken-salad-2
 *   a24f... (noodles) → mix-spicy-veggy-noodles-goat, spicy-spaghetti-veggies
 *   a333... (beans) → beans-corn, porridge-beans
 *   f6eb... (indomie) → indomie-egg-sauce, spicy-noodles-beef-egg
 *   5fe9... (ewa agoyin) → ewa-agoyin-plantain-fish, ewagoyin-yam-plantain-zobo
 *   And several others within swallows and protein categories.
 */
export const menuData: MenuItem[] = [
  // Main Dishes
  { id: 'village-rice-beef-ponmo-fish', name: 'Village Rice with Beef, Ponmo & Fish', description: 'Village rice cooked with beef, ponmo and fish', price: 5600, category: 'main', image: '/images/menu/459645aa80f1c700599654925dbdd06d578860988d6055f170029253980ea40e.jpg' },
  { id: 'mix-spicy-veggy-noodles-goat', name: 'Mix Spicy Veggy Noodles with Goat Meat', description: 'Noodles cooked with spicy veggies and goat meat', price: 5300, category: 'main', image: '/images/menu/a24f26ab43481c912fe3c191aef60ffc66b706f86f0fd8eb359f2edd66682478.jpg' },
  { id: 'ofada-rice-sauce', name: 'Ofada Rice with Sauce', description: 'Ofada rice served with sauce, a boiled egg and ponmo', price: 5100, category: 'main', image: '/images/menu/7a1febdce30887c53301223ff644137a41cfd301242bdf2fe866ac02b38ae06e.jpg', tag: "Chef's Pick" },
  { id: 'yam-egg-sauce', name: 'Yam and Egg Sauce', description: 'Well cooked yam with egg mixed with fresh tomatoes, onions and pepper', price: 4600, category: 'main', image: '/images/menu/f2ecbedb6fc6abf47b576ee51b811ec6b12dff5601c94071707da0dd5fe09c91.jpg' },
  { id: 'jollof-spaghetti-chicken', name: 'Jollof Spaghetti with Chicken', description: 'Spaghetti cooked in tomato puree and served with chicken', price: 4400, category: 'main', image: '/images/menu/39047544766_1f1db87a-a062-492c-a8f4-1eccd5419289.jpg' },
  { id: 'jollof-spaghetti-turkey', name: 'Jollof Spaghetti and Turkey', description: 'Jollof spaghetti and fried peppered turkey', price: 4300, category: 'main', image: '/images/menu/35a6fd8d-d103-421d-bbb0-2c0119ba5af7.jpg' },
  { id: 'beans-corn', name: 'Beans and Corn', description: 'Beans cooked in a broth with corn', price: 3900, category: 'main', image: '/images/menu/a33335bc88c97d4b28691918bc399de65143aa08db1ce0883399aba8b7180f1e.jpg' },
  { id: 'spicy-spaghetti-veggies', name: 'Spicy Spaghetti with Mix Veggies', description: 'Spaghetti cooked with mixed veggies', price: 3600, category: 'main', image: '/images/menu/a24f26ab43481c912fe3c191aef60ffc66b706f86f0fd8eb359f2edd66682478.jpg' },
  { id: 'porridge-beans', name: 'Porridge Beans', description: 'Softly cooked beans mixed with pepper sauce', price: 3300, category: 'main', image: '/images/menu/a33335bc88c97d4b28691918bc399de65143aa08db1ce0883399aba8b7180f1e.jpg' },
  { id: 'indomie-egg-sauce', name: 'Indomie and Fried Egg Sauce', description: 'Indomie and egg sauce', price: 2950, category: 'main', image: '/images/menu/f6eb2f23327fc4685ea67df37a185bacf9d07241ac6a02190ccfd8186f54ad10.jpg' },
  { id: 'egg-sauce', name: 'Egg Sauce', description: 'Scrambled eggs fried with tomatoes and onions', price: 2800, category: 'main', image: '/images/menu/00990f71a3b597b83586b31d00f838b810c9a941d325668b3c227af10caffdf1.jpg' },
  { id: 'jollof-spaghetti', name: 'Jollof Spaghetti', description: 'Tasty spaghetti cooked in pepper tomatoes sauce', price: 2800, category: 'main', image: '/images/menu/39047544754_78662d93-aaf5-41a4-b2ee-c207d0662d85.jpg' },
  { id: 'jollof-rice-1-pack', name: 'Jollof Rice \u2013 1 Pack', description: 'Made with tomato sauce, seasoning, rice, etc', price: 2600, category: 'main', image: '/images/menu/54cf7fa932febc83949b0da48ad9dff44f0aafa3cd213bf279822f90fb482b3d.jpg', tag: 'Bestseller' },
  { id: 'fried-rice-1-pack', name: 'Fried Rice \u2013 1 Pack', description: 'Made with carrots, green peas, spring onion, etc', price: 3500, category: 'main', image: '/images/menu/1161d6306f3a9dd8d51d0384b1397acadb70cb6398b137891976b527b5797821.jpg' },

  // Combos
  { id: 'spaghetti-asun', name: 'Spaghetti Asun', description: 'Spaghetti with vegetable oil, tomatoes, red pepper, bell peppers, onions, spices and chicken', price: 6500, category: 'combo', image: '/images/menu/21dba8d811443aa67ab7278a4e6cd703a750bc31d8255237f5feda4d5498c649.jpg' },
  { id: 'jollof-moimoi-plantain-chicken', name: 'Jollof Rice, Moimoi, Plantain & Chicken', description: 'Jollof rice served with moi moi, plantain and chicken', price: 6500, category: 'combo', image: '/images/menu/07b422e3336633130f32a5b5e3327ae74832876d7e7e59c91ffbfa2358dc4a87.jpg', tag: 'Popular' },
  { id: 'fried-rice-chicken-salad', name: 'Fried Rice, Chicken & Salad', description: 'Fried rice served with chicken and salad', price: 6000, category: 'combo', image: '/images/menu/1161d6306f3a9dd8d51d0384b1397acadb70cb6398b137891976b527b5797821.jpg' },
  { id: 'amala-ewedu-gbegiri-assorted', name: 'Two Wraps of Amala, Ewedu & Gbegiri with Assorted Meats', description: 'Wraps of amala served with ewedu, gbegiri and assorted meats', price: 6000, category: 'combo', image: '/images/menu/e8467d615319a77c8f255be6d402984ef1fdbafab3b099d8c7c2412b0798652d.jpg' },
  { id: 'ofada-rice-chicken', name: 'Ofada Rice and Chicken', description: 'Plain steamed Ofada rice with sauce and chicken', price: 6100, category: 'combo', image: '/images/menu/9711eec008dfecea85d797f6192d1aeed576a68c4f46789d269cfe61219e1344.jpg' },
  { id: 'spicy-noodles-beef-egg', name: 'Spicy Noodles with Beef or Egg Sauce', description: 'Spicy noodles served with beef or egg sauce', price: 5500, category: 'combo', image: '/images/menu/f6eb2f23327fc4685ea67df37a185bacf9d07241ac6a02190ccfd8186f54ad10.jpg' },
  { id: 'jollof-rice-chicken', name: 'Jollof Rice and Chicken', description: 'Jollof rice served with chicken', price: 5200, category: 'combo', image: '/images/menu/ba7e7012c1f03571fd4c2f5b5fdb66a61cc8707f4af7ab21bb01d693f1e1707b.jpg' },
  { id: 'yam-titus-sauce', name: 'Yam and Titus Sauce', description: 'Yam served with Titus sauce', price: 5200, category: 'combo', image: '/images/menu/3910d6849599c3073e4f2d04e6c425816787cf0865e87abe6f159fb2ea71f5ee.jpg' },
  { id: 'ewa-agoyin-plantain-fish', name: 'Ewa Agoyin, Plantain & Round Fish', description: 'Ewa agoyin served with plantain and round fish', price: 5200, category: 'combo', image: '/images/menu/5fe9415b0702f575411827ee243285760308159f08d0f7519fb3048b394bda86.jpg' },
  { id: 'semo-ogbono-beef-ponmo', name: 'Two Wraps of Semo & Ogbono with Beef & Ponmo', description: 'Wraps of semo served with ogbono, 1 beef and 1 ponmo', price: 5000, category: 'combo', image: '/images/menu/2ae98df2c8b94714fdb72bacc107aad9bf49bca974b35577dd71cf55597110a4.jpg' },
  { id: 'ugwu-rice-plantain-beef', name: 'Ugwu Sauce & White Rice with Plantain & Beef', description: 'White rice served with ugwu sauce with beef', price: 4800, category: 'combo', image: '/images/menu/6ce1b2fe7d024826dbabf2ce421f5a265bafd7a678eb51d83ebea30cde5a46a4.jpg' },
  { id: 'fried-rice-chicken-salad-2', name: 'Fried Rice & Chicken with Salad', description: 'Fried rice served with salad and chicken', price: 4800, category: 'combo', image: '/images/menu/1161d6306f3a9dd8d51d0384b1397acadb70cb6398b137891976b527b5797821.jpg' },
  { id: 'fried-rice-and-chicken', name: 'Fried Rice and Chicken', description: 'Fried rice served with chicken', price: 4900, category: 'combo', image: '/images/menu/d0c3589ca6d9eb6da2618720b9bee14fba19cc735fd19d84dfe9b3893f971406.jpg' },
  { id: 'ewagoyin-yam-plantain-zobo', name: 'Ewagoyin, Yam & Plantain with Zobo', description: 'Ewagoyin, yam and plantain with chilled zobo', price: 4500, category: 'combo', image: '/images/menu/5fe9415b0702f575411827ee243285760308159f08d0f7519fb3048b394bda86.jpg' },
  { id: 'yam-porridge-titus', name: 'Yam Porridge with Titus Fish', description: 'Well cooked yam stewed with sweet potatoes, very delish', price: 4300, category: 'combo', image: '/images/menu/5264149846daf61b1dcb36fda7a9600439b87286e509721e22c16386e0de1b86.jpg' },
  { id: 'eba-okro-beef-ponmo', name: 'Two Wraps of Eba with Okro Soup, Beef & Ponmo', description: 'Two wraps of eba served with okro soup, ponmo and beef', price: 4300, category: 'combo', image: '/images/menu/d16a699d4bb71d4223fad75a0be0b3e734fe6784a8fb3f9d4de191b6b2b2177e.jpg' },
  { id: 'bread-akara-zobo', name: 'Bread and Akara with Zobo', description: 'Bread coated with akara and chilled zobo', price: 3900, category: 'combo', image: '/images/menu/7dac90ce76950fcc234e4a0a6ccb800df314837d187b865d8e5583af37026804.jpg' },
  { id: 'plantain-pepper-sauce', name: 'Plantain and Pepper Sauce', description: 'Fried plantain and pepper sauce', price: 3800, category: 'combo', image: '/images/menu/44ecdb968594d194948b89c1c78a1c031f4501afb3fecfaa5776a6767d7e7fb2.jpg' },
  { id: 'boil-plantain-vegetable', name: 'Boil Ripe Plantain with Vegetable', description: 'Boil plantain served with vegetables garnished with ponmo and fish', price: 3800, category: 'combo', image: '/images/menu/deed765e156d3654abe8ce02fd3bf013b18eb806fdebb2e2d48a253bc1d9eb46.jpg' },
  { id: 'ewa-agoyin-bread', name: 'Ewa Agoyin with Bread', description: 'Combo of ewa agoyin and bread', price: 3100, category: 'combo', image: '/images/menu/7dac90ce76950fcc234e4a0a6ccb800df314837d187b865d8e5583af37026804.jpg' },
  { id: 'amala-ewedu-gbegiri', name: 'Amala with Ewedu and Gbegiri', description: 'Amala with ewedu and gbegiri with beef', price: 3000, category: 'combo', image: '/images/menu/e8467d615319a77c8f255be6d402984ef1fdbafab3b099d8c7c2412b0798652d.jpg' },
  { id: 'beans-rice', name: 'Beans and Rice', description: 'White rice served with beans', price: 2800, category: 'combo', image: '/images/menu/43749810f997e0b33fde7cf61c01d970883dc805072885ec9efd83b169c31b3b.jpg' },
  { id: 'white-rice-stew', name: 'White Rice & Stew', description: 'Stew served with white steamed rice', price: 2300, category: 'combo', image: '/images/menu/31c4ab04fa96d99a15d290f1b49bf111efb90c1579951b350a5ee7139976cd98.jpg' },

  // Soups
  { id: 'ofada-sauce', name: 'Ofada Sauce', description: 'Ofada rice sauce', price: 4800, category: 'soups', image: '/images/menu/d4cb39ca-8a35-4d10-8772-140b238a21b5.jpg' },
  { id: 'afang-soup', name: 'Afang Soup', description: 'Slimy-textured soup loaded with spinach and okazi leaves, chunks of protein with spices', price: 3100, category: 'soups', image: '/images/menu/e9850a4a229d5d0f418d8e07dcb0b9e2b3ccb15875184a109a73c8a7c2288695.jpg' },
  { id: 'efo-riro-soup', name: 'Efo Riro Soup', description: 'Stirred leafy vegetable soup loaded with assorted meat', price: 3100, category: 'soups', image: '/images/menu/df16766c011d20e5800b4703a2334a0e3ff3ef40325ef47ab6f64ad575285db1.jpg', tag: 'Popular' },
  { id: 'edi-kai-kong', name: 'Edi Kai Kong Soup', description: 'Made with bitter leaf and water leaf', price: 2800, category: 'soups', image: '/images/menu/1b33068e-18c9-4b81-8b8c-c9b8f4779998.jpg' },
  { id: 'vegetable-soup', name: 'Vegetable Soup', description: 'Stirred leafy vegetable soup', price: 2800, category: 'soups', image: '/images/menu/39047544697_a6f9112a-ca96-48d3-b730-1ff72028de62.jpg' },
  { id: 'okro-soup', name: 'Okro Soup', description: 'Viscous textured okro mixed with seasoned meat and spices', price: 2800, category: 'soups', image: '/images/menu/a574d9dd-a17d-43a4-ae29-1e69ec60e6a1.jpg' },
  { id: 'banga-soup', name: 'Banga Soup', description: 'Delicious soup made from palm nut fruit, an assortment of spices, meat and fish', price: 2800, category: 'soups', image: '/images/menu/39047544753_2eb5bce6-e828-4f1c-863c-ef0d9509cd1c.jpg' },
  { id: 'egusi-soup', name: 'Egusi Soup', description: 'Traditional delicacy made with melon, red oil, ugu leaves, pepper, seasoning', price: 2500, category: 'soups', image: '/images/menu/39047544695_41bfbc0b-32ee-405c-856d-01f67ac4ff66.jpg', tag: 'Bestseller' },
  { id: 'mixed-assorted-stew-bowl', name: 'Mixed Assorted Stew (Bowl)', description: 'Pepper stew with different assorted meat', price: 30000, category: 'soups', image: '/images/menu/50d519ef-b10a-4cf3-8969-7402b2ba4efa.jpg' },
  { id: 'efo-riro-bowl', name: 'Efo Riro in Bowl', description: '1 litre bowl with ten pieces of protein, beef, goat meat, ponmo, assorted', price: 25000, category: 'soups', image: '/images/menu/e57a51d440037ebd2fdcb7831eb476a7539606f87860c14f6447a4719556ebc3.jpg' },

  // Swallows
  { id: 'okro-combo-eba', name: 'Okro Combo with Eba', description: 'Okro combo with ejakika and eba', price: 3200, category: 'swallows', image: '/images/menu/4627aafe55e2308e5010217a64d9324b4e0d166d11de1d5f5140e35e873a68db.jpg' },
  { id: 'pounded-yam', name: 'Pounded Yam', description: 'Puna yam boiled until fork tender then mashed into a doughy consistency', price: 2000, category: 'swallows', image: '/images/menu/2b3fd726ced30470852e6726a5ffb942f31baa6ba244b7651f626d537a8a0318.jpg' },
  { id: 'poundo', name: 'Poundo', description: 'Made with processed yam flour stirred in boiling water to desired texture', price: 1600, category: 'swallows', image: '/images/menu/8e8e4eb4870c89822f9179cda57e2f83effe1b3eb12af5cb6999753929eb1a22.jpg' },
  { id: 'semo-two-wraps', name: 'Semo \u2013 Two Wraps', description: 'Made with semovita flour and water', price: 1200, category: 'swallows', image: '/images/menu/9511c031204f447f8d5729b62eefa8e71de99755447d653a8ea19635a4659f68.jpg' },
  { id: 'amala-two-wraps', name: 'Amala \u2013 Two Wraps', description: 'Made with dried yam blended into flour, cooked into a doughy consistency', price: 1200, category: 'swallows', image: '/images/menu/e8467d615319a77c8f255be6d402984ef1fdbafab3b099d8c7c2412b0798652d.jpg' },
  { id: 'fufu-two-wraps', name: 'Fufu \u2013 Two Wraps', description: 'Grounded cassava and yam, peeled, boiled and pounded into a ball', price: 1200, category: 'swallows', image: '/images/menu/9511c031204f447f8d5729b62eefa8e71de99755447d653a8ea19635a4659f68.jpg' },
  { id: 'eba-two-wraps', name: 'Eba \u2013 Two Wraps', description: 'Fried cassava grounded into flour combined with hot water', price: 1200, category: 'swallows', image: '/images/menu/4627aafe55e2308e5010217a64d9324b4e0d166d11de1d5f5140e35e873a68db.jpg' },

  // Protein
  { id: 'turkey-medium', name: 'Turkey \u2013 Medium', description: 'Tender and juicy with crispy skin', price: 7000, category: 'protein', image: '/images/menu/6f1c8c98d19ac75d403ebbb95bde1a7ad1a7865607e8469037d2eb44643aa8fd.jpg' },
  { id: 'goat-meat', name: 'Goat Meat', description: 'Delicious well seasoned goat meat cooked till tender', price: 4000, category: 'protein', image: '/images/menu/d98f982bef16020b22f5d89d8c5e5abb15029359db1a93ed8344f3e9cb25a6dc.jpg' },
  { id: 'cow-leg', name: 'Cow Leg', description: 'Delicious cow leg cooked till tender', price: 4000, category: 'protein', image: '/images/menu/2c56183554eab9a7f8dcf5dc53d0872b3fbb2d6aadb02d2c0639b8a1fb813d18.jpg' },
  { id: 'chicken-small', name: 'Chicken \u2013 Small per Piece', description: 'Deliciously cooked chicken', price: 3500, category: 'protein', image: '/images/menu/28252ef0298af0cee3266f5e947d1253c95ea25c47e00b10c174b9c8150e44f3.jpg' },
  { id: 'titus-fish', name: 'Titus Fish per Piece', description: 'Succulent fried titus fish', price: 3500, category: 'protein', image: '/images/menu/e76780a342498d5a909dae82df0ddcf1b7567567a5764c42c114ea69e74dca59.jpg' },
  { id: 'hake-fish', name: 'Hake Fish per Piece', description: 'Pan-fried hake with red pepper relish', price: 3500, category: 'protein', image: '/images/menu/39047544715_6c023091-92d5-4fcf-91ef-9e7c684a6ab1.jpg' },
  { id: 'chicken-big', name: 'Chicken \u2013 Big per Piece', description: 'Deliciously cooked chicken', price: 3000, category: 'protein', image: '/images/menu/28252ef0298af0cee3266f5e947d1253c95ea25c47e00b10c174b9c8150e44f3.jpg' },
  { id: 'beef', name: 'Beef per Piece', description: 'Fried beef', price: 2500, category: 'protein', image: '/images/menu/af74e833afe565f7a3fc24206dc07f6232b902e96e3165dbf21a5747c3912218.jpg' },
  { id: 'assorted-meat', name: 'Assorted Meat', description: 'Saki, heart, floater (fuku), roundabout, liver', price: 2000, category: 'protein', image: '/images/menu/ee27b8ac8d6109e5d3e47e427192c38bad76cb3e1f40182d24ca6839cf680588.jpg' },
  { id: 'eja-kika', name: 'Eja Kika \u2013 Small', description: 'Smoked panla fish', price: 1500, category: 'protein', image: '/images/menu/bdebd3e126334122b4ac3c6643fef7b60510c7ceb2065acfcaeef1626478c5ac.jpg' },
  { id: 'ponmo', name: 'Ponmo', description: 'Succulent cow skin marinated and prepared in a spicy hot sauce', price: 1500, category: 'protein', image: '/images/menu/26019b5e00320c9eb4129163a0ba5e12719dbeb0ce181bfc74ede03e205ebd48.jpg' },
  { id: 'boiled-egg', name: 'Boiled Egg', description: 'Well cooked boiled egg', price: 650, category: 'protein', image: '/images/menu/15d638fa-5ae8-4fa2-9e4c-a3f8e429c06e.jpg' },

  // Appetizers
  { id: 'catfish-pepper-soup-appetizer', name: 'Catfish Pepper Soup', description: 'Small bowl of catfish pepper soup', price: 7000, category: 'appetizers', image: '/images/menu/d03c9096-33f0-4f5d-836c-495ecc8653ed.jpg' },
  { id: 'chicken-wings-pepper-soup', name: 'Chicken Wings Pepper Soup', description: 'Pepper soup and chicken wings', price: 6700, category: 'appetizers', image: '/images/menu/42158601590_56db7290-58d3-43e2-96fc-96822e9a0081.jpg' },
  { id: 'assorted-pepper-soup', name: 'Assorted Pepper Soup', description: 'Well prepared pepper soup with assorted meat', price: 5300, category: 'appetizers', image: '/images/menu/a51e7f4f-d84e-4f42-8c36-0c4d9acbb07d.jpg' },
  { id: 'moi-moi', name: 'Moi Moi', description: 'Steamed bean pudding made from black-eyed beans, onions and fresh ground red peppers', price: 1200, category: 'appetizers', image: '/images/menu/bcde9537c543960c8e98097ddbcf9732eea0755c761556be957cf077d8edcebc.jpg' },
  { id: 'plantain-diced', name: 'Plantain \u2013 Diced', description: 'Fried diced plantain', price: 950, category: 'appetizers', image: '/images/menu/44ecdb968594d194948b89c1c78a1c031f4501afb3fecfaa5776a6767d7e7fb2.jpg' },

  // Pepper Soups
  { id: 'cowleg-pepper-soup-sweet-potatoes', name: 'Cowleg Pepper Soup with Sweet Potatoes', description: 'Enjoy the spicy blend of tender cooked cowleg and spices in every bite', price: 8500, category: 'peppersoup', image: '/images/menu/2c56183554eab9a7f8dcf5dc53d0872b3fbb2d6aadb02d2c0639b8a1fb813d18.jpg' },
  { id: 'catfish-pepper-soup-yam', name: 'Catfish Pepper Soup with Yam', description: 'Catfish cooked in watery spiced sauce served with yam', price: 8500, category: 'peppersoup', image: '/images/menu/91af06c364a6e7fc152e755469fed28c2e33defed32c1825960c2c6e26a39caf.jpg' },
  { id: 'catfish-pepper-soup', name: 'Catfish Pepper Soup', description: 'Well spiced catfish cooked in light pepper sauce', price: 8300, category: 'peppersoup', image: '/images/menu/834176f3-5918-451b-b6a8-6f487f45acbd.jpg', tag: 'Popular' },
  { id: 'goat-meat-pepper-soup', name: 'Goat Meat Pepper Soup', description: 'Goat meat well cooked to tender in light spicy pepper sauce', price: 7800, category: 'peppersoup', image: '/images/menu/0a9e327c811ec6151fa6f12e566871b635ffd7180b74dd2968649d6bb451c754.jpg' },
  { id: 'catfish-pepper-soup-plantains', name: 'Catfish Pepper Soup with Unripe Plantains', description: 'Catfish cooked with unripe plantains in light spicy pepper sauce', price: 7300, category: 'peppersoup', image: '/images/menu/8d374b3897fdf017496d82b859a516f488b364d9c2539938a6905b9a4025d538.jpg' },
  { id: 'catfish-pepper-soup-rice', name: 'Catfish Pepper Soup with White Rice', description: 'Catfish cooked in watery spicy sauce served with white rice', price: 7000, category: 'peppersoup', image: '/images/menu/9cd7a7e083ab0ea86edf3559b311c32fcbc78fc631dccbdb5920a5cfa4bc6101.jpg' },
  { id: 'assorted-meat-pepper-soup', name: 'Assorted Meat Pepper Soup', description: 'Mixed shaki, liver, heart, roundabout soft cooked in light pepper sauce, with rice or agidi', price: 6600, category: 'peppersoup', image: '/images/menu/39047544688_9185eb3e-b2a1-488f-8b3a-fe4045d2c396.jpg' },

  // Snacks
  { id: 'small-chops', name: 'Small Chops', description: 'Puff puff, mosa, samosa, spring roll, chicken', price: 2900, category: 'snacks', image: '/images/menu/bb5b65d9-579a-468d-b3a2-ad45527a5bb2.jpg', tag: 'Popular' },
  { id: 'samosa', name: 'Samosa', description: 'Crunchy samosas', price: 900, category: 'snacks', image: '/images/menu/5638e891-140c-4878-a037-135a2689c002.jpg' },
  { id: 'spring-roll', name: 'Spring Roll', description: 'Spring rolls', price: 900, category: 'snacks', image: '/images/menu/0c4ac550-7e88-45d3-afb0-7b8501f5cdce.jpg' },
  { id: 'puff-puff', name: 'Puff Puff', description: 'Tasty crunchy puff puff', price: 850, category: 'snacks', image: '/images/menu/2bd3f696-3163-45c3-a3c9-dc86085b54f4.jpg' },
  { id: 'mosa', name: 'Mosa', description: '5 pieces of tasty mosa', price: 800, category: 'snacks', image: '/images/menu/a1003947-520e-4b77-871d-a0cff64af9dc.jpg' },

  // Breakfast
  { id: 'moimoi-pap', name: 'Moi Moi and Pap', description: 'Bean pudding served with pap', price: 3800, category: 'breakfast', image: '/images/menu/eb1a9a646d5c92aa93a7b0cfc033063f7276b46d35f5bda530d7effbb5b65555.jpg' },
  { id: 'pap-akara', name: 'Pap and Akara', description: 'Corn porridge and beans cake with milk and sugar', price: 3400, category: 'breakfast', image: '/images/menu/5fe4b34c-82f3-4e4f-a874-41201f8e3ce7.jpg', tag: 'Popular' },
  { id: 'akara', name: 'Akara', description: 'Fried beans cake', price: 2300, category: 'breakfast', image: '/images/menu/cc8cb63f-6f4a-4a92-87ab-f12c3eb2345e.jpg' },

  // Drinks
  { id: 'chi-exotic', name: 'Chi Exotic Can', description: 'Fruit nectar blend of distinctive tropical fruits', price: 1500, category: 'drinks', image: '/images/menu/1ab1a1eaf671d2c642ee1533b4f2a7c5b8c515ca07d355d904afefed9caac252.jpg' },
  { id: 'zobo', name: 'Zobo', description: 'Chilled zobo drink', price: 1000, category: 'drinks', image: '/images/menu/d8045c0e-c336-4a27-b081-f43dc6e9b080.jpg' },
  { id: 'coca-cola', name: 'Coca-Cola Original 50cl', description: 'Carbonated soft drink', price: 900, category: 'drinks', image: '/images/menu/eebd60dee6c926fa237fe0706da7be6c9e41571829364ab95f11ad18d68e200f.jpg' },
  { id: 'fanta-orange', name: 'Fanta Orange 50cl', description: 'Fruit flavored carbonated drink', price: 900, category: 'drinks', image: '/images/menu/18ca9171863d3aeeffa9025d2158284a8d74595c119f681d01e73f1e321971d8.jpg' },
  { id: 'bottled-water', name: 'Bottled Water', description: 'Cold drinking water', price: 500, category: 'drinks', image: '/images/menu/bf88f58b5b77b101ec0ca4b50e597a1e58271b760446bd7b9c381fd9ee2593ec.jpg' },

  // Yoghurt
  { id: 'habib-yogurt', name: 'Habib Sweetened Yogurt \u2013 550ml', description: '550ml Habib yoghurt', price: 3200, category: 'yoghurt', image: '/images/menu/c8bc593eacaa031d21e0ee80304879dadeee6772631f2c5f7b533575112695ce.jpg' },
  { id: 'cashew-nut', name: 'Cashew Nut', description: 'Tasty cashew nut', price: 2600, category: 'yoghurt', image: '/images/menu/3ec6f66b-fa4b-4058-901b-4c50a39d6d6e.jpg' },
  { id: 'granola', name: 'Granola', description: 'Granola topping', price: 1500, category: 'yoghurt', image: '/images/menu/f3cc87a3-988e-4587-bf95-894dc43dad30.jpg' },
  { id: 'fura', name: 'Fura', description: 'Fura yoghurt', price: 500, category: 'yoghurt' },
];
