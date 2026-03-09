import FaceScanner from 'page/FaceScanner/FaceScanner';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SkinAnalysisPage = () => {
    const navigate = useNavigate();

    const handleAnalysisComplete = (analysis: any, products: any[]) => {
        navigate('/dashboard', {
            state: {
                incomingProducts: products,
                analysisType: analysis.type,
                analysisInsight: analysis.insight
            }
        });
    };

    return (
        <div className="analysis-page">
            <FaceScanner 
                onSkip={() => navigate('/dashboard')} 
                onComplete={handleAnalysisComplete} 
            />
        </div>
    );
};

export default SkinAnalysisPage;