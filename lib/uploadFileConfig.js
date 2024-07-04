import dashboardService from "@/services/dashboardService";

const uploadFiles = async (files, token) => {

    console.log(files);

    if (!Array.isArray(files)) {
        files = [files];
    }

    const results = [];

    for (const file of files) {
        const fileName = file.name;
        const response = await dashboardService.getUploadLink(fileName, token);
        const uploadLink = response.data;

        if (uploadLink) {
            const data = {
                url: uploadLink,
                formData: file,
            };

            const uploadResponse = await dashboardService.uploadFile(data);
            const imageUrl = uploadResponse?.url;
            const cleanImageUrl = imageUrl?.split('?')[0];

            if (uploadResponse.ok) {
                results.push(cleanImageUrl);
            } else {
                throw new Error('File upload failed');
            }
        }
    }

    return results;
};

export default uploadFiles;
