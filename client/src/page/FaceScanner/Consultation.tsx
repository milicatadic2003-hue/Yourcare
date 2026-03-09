import React from 'react';
import FaceScanner from './FaceScanner'; 

const ConsultationPage = () => {

    const handleAnalysisComplete = (analysis: any, products: any[]) => {
        console.log("Analiza primljena u roditelju:", analysis);
        console.log("Preporučeni proizvodi:", products);
        
        alert(`Analiza završena: ${analysis.type}. Proizvoda pronađeno: ${products.length}`);
    };

    const handleSkip = () => {
        console.log("Korisnik je preskočio skeniranje.");
    };

    return (
        <div>
            <FaceScanner 
                onSkip={handleSkip} 
                onComplete={handleAnalysisComplete} 
            />
        </div>
    );
};

export default ConsultationPage;