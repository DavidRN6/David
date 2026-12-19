import { projectImage } from "../assets/assets.js";
import { projects as details } from "./projectDetails.js";

export const projects = details.map(({ image, ...project }) => ({
  ...project,
  image: { ...image, src: projectImage(image.src) },
}));
