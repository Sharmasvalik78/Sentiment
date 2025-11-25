import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { EmotionScores } from '../types';

interface EmotionRadarProps {
  emotions: EmotionScores;
}

const EmotionRadar: React.FC<EmotionRadarProps> = ({ emotions }) => {
  const data = [
    { subject: 'Joy', A: emotions.joy, fullMark: 100 },
    { subject: 'Surprise', A: emotions.surprise, fullMark: 100 },
    { subject: 'Fear', A: emotions.fear, fullMark: 100 },
    { subject: 'Sadness', A: emotions.sadness, fullMark: 100 },
    { subject: 'Disgust', A: emotions.disgust, fullMark: 100 },
    { subject: 'Anger', A: emotions.anger, fullMark: 100 },
  ];

  return (
    <div className="w-full h-[300px] text-xs">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#cbd5e1', fontSize: 12, fontWeight: 500 }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Intensity"
            dataKey="A"
            stroke="#f43f5e"
            strokeWidth={3}
            fill="#f43f5e"
            fillOpacity={0.4}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
            itemStyle={{ color: '#f43f5e' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmotionRadar;
