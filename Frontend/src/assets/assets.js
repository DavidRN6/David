import avatar from "./avatar.webp";
import avatar3 from "./avatar3.png";
import about from "./about.jpg";

export const assets = {
  avatar,
  avatar3,
  about,
};

/*
  صور المشاريع: حطها كلها فى src/assets/projects/
  projectImage("Vesto.webp") بترجّع الصورة بنفس اسم الملف بالظبط (حروف كبيرة/صغيرة ومسافات).
  لو الملف مش موجود بترجّع undefined والـ card بيعرض placeholder بدل ما الـ build يقع.
*/
const files = import.meta.glob("./projects/*.{webp,png,jpg,jpeg}", {
  eager: true,
  import: "default",
});

export const projectImage = (name) => files[`./projects/${name}`];
