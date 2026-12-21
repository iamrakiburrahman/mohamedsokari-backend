import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import config from '../config';
import { Category } from '../app/modules/category/category.model';

// Idempotent: existing categories (matched by name) are left untouched.
const CATEGORIES: { name: string; file: string }[] = [
     { name: 'Phones & Tablets', file: 'phone_tablate' },
     { name: 'Computers & Tech', file: 'computer_tech' },
     { name: 'Home Appliances', file: 'home_appliances' },
     { name: 'TV, Audio & Cameras', file: 'tv_audio_camera' },
     { name: 'Furniture & Decor', file: 'furniture_decor' },
     { name: 'Motor and Vehicles', file: 'motor_vehicles' },
     { name: 'Fashion & Beauty', file: 'fashion_beauty' },
     { name: 'Jewelry & Watches', file: 'jewelry_watch' },
     { name: 'Toys & Games', file: 'toys_games' },
     { name: 'Books & Media', file: 'book_and_media' },
     { name: 'Health and Personal care', file: 'health_persional_care' },
     { name: 'Sports', file: 'sports' },
     { name: 'Arts & Crafts', file: 'arts_crafts' },
     { name: 'Tools & DIY', file: 'tools_dye' },
];

const run = async () => {
     await mongoose.connect(config.database_url as string);
     const srcDir = path.join(__dirname, 'category-images');
     const destDir = path.join(process.cwd(), 'uploads', 'image');
     fs.mkdirSync(destDir, { recursive: true });

     let created = 0;
     for (const c of CATEGORIES) {
          if (await Category.exists({ name: c.name })) {
               console.log(`skip   ${c.name}`);
               continue;
          }
          const fileName = `${c.file}.jpg`;
          fs.copyFileSync(path.join(srcDir, fileName), path.join(destDir, fileName));
          await Category.create({ name: c.name, image: `/image/${fileName}` });
          created++;
          console.log(`create ${c.name}`);
     }
     console.log(`Done. ${created} created.`);
     await mongoose.disconnect();
};

run().catch((e) => {
     console.error(e);
     process.exit(1);
});
