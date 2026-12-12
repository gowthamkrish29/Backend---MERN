// const filePath = path.join("folder" , "file" , "resuem.txt")

// console.log("FILE PATH: ", filePath);
// console.log("Parent Folder: " , path.dirname(filePath));
// console.log("File Name:" , path.basename(filePath));
// console.log("Extension: " . path.extname(filePath));


import path from "path"

export const filePath = path.join("folder", "file", "resume.txt")

export const getFileName = () => {
    return path.basename(filePath)
}
