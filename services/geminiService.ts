// Make TypeScript aware of the global tmImage object from the script tag in index.html
declare const tmImage: any;

import { AbacaResult } from '../types';

const modelURL = "https://teachablemachine.withgoogle.com/models/4QpZJrIp_/model.json";
const metadataURL = "https://teachablemachine.withgoogle.com/models/4QpZJrIp_/metadata.json";

let model: any = null;

// Static data for each grade, now using keys for translation
const gradeData: { [key: string]: Omit<AbacaResult, 'grade' | 'confidence'> } = {
    "s2": {
        descriptionKey: "s2_desc",
        price: "$3.50 - $4.00 USD",
        usesKeys: ["s2_use_1", "s2_use_2", "s2_use_3", "s2_use_4"],
    },
    "g": {
        descriptionKey: "g_desc",
        price: "$2.80 - $3.20 USD",
        usesKeys: ["g_use_1", "g_use_2", "g_use_3", "g_use_4"],
    },
    "jk": {
        descriptionKey: "jk_desc",
        price: "$2.40 - $2.80 USD",
        usesKeys: ["jk_use_1", "jk_use_2", "jk_use_3", "jk_use_4"],
    },
    "m1": {
        descriptionKey: "m1_desc",
        price: "$1.80 - $2.10 USD",
        usesKeys: ["m1_use_1", "m1_use_2", "m1_use_3", "m1_use_4"],
    },
    "Unclassified": {
        descriptionKey: "unclassified_desc",
        price: "N/A",
        usesKeys: ["unclassified_use_1"],
    }
};

export async function loadModel() {
    if (model) return; // Model already loaded
    try {
        model = await tmImage.load(modelURL, metadataURL);
        console.log("Teachable Machine model loaded.");
    } catch (error) {
        console.error("Error loading Teachable Machine model:", error);
        throw new Error("Could not load the analysis model.");
    }
}

export async function analyzeAbacaImage(imageElement: HTMLImageElement): Promise<AbacaResult> {
    if (!model) {
        throw new Error("Analysis model is not loaded yet.");
    }
    try {
        const prediction = await model.predict(imageElement);

        if (!prediction || prediction.length === 0) {
            throw new Error("No prediction could be made from the image.");
        }

        const topPrediction = prediction.reduce((prev: any, current: any) => (prev.probability > current.probability) ? prev : current);
        
        const modelOutputGrade = topPrediction.className;
        const confidence = `${(topPrediction.probability * 100).toFixed(1)}%`;

        const gradeMapping: { [key: string]: string } = {
            "S2": "s2",
            "G": "g",
            "JK": "jk",
            "M1": "m1",
        };

        const grade = gradeMapping[modelOutputGrade] || "Unclassified";

        const staticData = gradeData[grade] || gradeData["Unclassified"];

        return {
            grade,
            confidence,
            ...staticData,
        };
    } catch (error) {
        console.error("Error during Teachable Machine prediction:", error);
        if (error instanceof Error) {
            throw new Error(`Prediction failed: ${error.message}`);
        }
        throw new Error("An unknown error occurred during prediction.");
    }
}