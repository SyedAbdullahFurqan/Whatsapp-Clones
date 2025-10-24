
const uploadPreset = "furanAli";

const url = `https://api.cloudinary.com/v1_1/dylsmyke9/upload`;

const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

formData.append("upload_preset", uploadPreset);
  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error?.message || "Upload failed");
  }

  return result;
};

export default uploadFile;