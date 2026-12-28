import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { TrendingUp } from 'lucide-react';
import './EmotionChart.css';

interface EmotionData {
  emotion: string;
  confidence: number;
  timestamp: Date;
}

interface EmotionChartProps {
  emotionHistory: EmotionData[];
  language: 'ml' | 'te' | 'hi' | 'pa' | 'bn' | 'en';
}

const getEmotionColor = (emotion: string) => {
  switch (emotion) {
    case 'happy': return '#10b981';
    case 'sad': return '#3b82f6';
    case 'angry': return '#ef4444';
    case 'excited': return '#f59e0b';
    case 'anxious': return '#8b5cf6';
    default: return '#6b7280';
  }
};

const CHART_MESSAGES = {
  ml: {
    emotionTrends: "വികാര പ്രവണതകൾ",
    emotionAnalytics: "വികാര വിശകലനം",
    confidenceTimeline: "വിശ്വാസ സമയരേഖ",
    emotionDistribution: "വികാര വിതരണം",
    recentEmotions: "സമീപകാല വികാരങ്ങൾ",
    startSpeaking: "നിങ്ങളുടെ വികാര പ്രവണതകൾ കാണാൻ സംസാരിക്കാൻ തുടങ്ങുക!"
  },
  te: {
    emotionTrends: "భావోద్వేగ ధోరణులు",
    emotionAnalytics: "భావోద్వేగ విశ్లేషణ",
    confidenceTimeline: "విశ్వాస సమయరేఖ",
    emotionDistribution: "భావోద్వేగ పంపిణీ",
    recentEmotions: "ఇటీవలి భావోద్వేగాలు",
    startSpeaking: "మీ భావోద్వేగ ధోరణులను చూడటానికి మాట్లాడటం ప్రారంభించండి!"
  },
  hi: {
    emotionTrends: "भावना रुझान",
    emotionAnalytics: "भावना विश्लेषण",
    confidenceTimeline: "विश्वास समयरेखा",
    emotionDistribution: "भावना वितरण",
    recentEmotions: "हाल की भावनाएं",
    startSpeaking: "अपने भावना रुझान देखने के लिए बोलना शुरू करें!"
  },
  pa: {
    emotionTrends: "ਭਾਵਨਾ ਰੁਝਾਨ",
    emotionAnalytics: "ਭਾਵਨਾ ਵਿਸ਼ਲੇਸ਼ਣ",
    confidenceTimeline: "ਭਰੋਸਾ ਸਮਾਂਰੇਖਾ",
    emotionDistribution: "ਭਾਵਨਾ ਵੰਡ",
    recentEmotions: "ਹਾਲ ਦੀਆਂ ਭਾਵਨਾਵਾਂ",
    startSpeaking: "ਆਪਣੇ ਭਾਵਨਾ ਰੁਝਾਨ ਦੇਖਣ ਲਈ ਬੋਲਣਾ ਸ਼ੁਰੂ ਕਰੋ!"
  },
  bn: {
    emotionTrends: "আবেগের প্রবণতা",
    emotionAnalytics: "আবেগ বিশ্লেষণ",
    confidenceTimeline: "আস্থার সময়রেখা",
    emotionDistribution: "আবেগের বিতরণ",
    recentEmotions: "সাম্প্রতিক আবেগ",
    startSpeaking: "আপনার আবেগের প্রবণতা দেখতে কথা বলা শুরু করুন!"
  },
  en: {
    emotionTrends: "Emotion Trends",
    emotionAnalytics: "Emotion Analytics",
    confidenceTimeline: "Confidence Timeline",
    emotionDistribution: "Emotion Distribution",
    recentEmotions: "Recent Emotions",
    startSpeaking: "Start speaking to see your emotion trends!"
  }
};

const EmotionChart: React.FC<EmotionChartProps> = ({ emotionHistory, language }) => {
  const messages = CHART_MESSAGES[language];  if (emotionHistory.length === 0) {
    return (
      <div className="emotion-chart">
        <div className="chart-header">
          <TrendingUp size={20} />
          <h4>{messages.emotionTrends}</h4>
        </div>
        <div className="no-data">
          <p>{messages.startSpeaking}</p>
        </div>
      </div>
    );
  }

  // Prepare data for line chart (confidence over time)
  const timelineData = emotionHistory.map((item, index) => ({
    index: index + 1,
    confidence: Math.round(item.confidence * 100),
    emotion: item.emotion,
    time: item.timestamp.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }));

  // Prepare data for emotion distribution
  const emotionCounts = emotionHistory.reduce((acc, item) => {
    acc[item.emotion] = (acc[item.emotion] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const distributionData = Object.entries(emotionCounts).map(([emotion, count]) => ({
    emotion,
    count,
    percentage: Math.round((count / emotionHistory.length) * 100),
    color: getEmotionColor(emotion)
  }));
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{`Time: ${data.time}`}</p>
          <p className="tooltip-value">
            <span style={{ color: getEmotionColor(data.emotion) }}>
              {data.emotion}: {data.confidence}%
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-value">
            <span style={{ color: data.color }}>
              {data.emotion}: {data.count} times ({data.percentage}%)
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="emotion-chart">      <div className="chart-header">
        <TrendingUp size={20} />
        <h4>{messages.emotionAnalytics}</h4>
      </div>

      <div className="chart-section">
        <h5>{messages.confidenceTimeline}</h5>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={timelineData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="index" 
                tick={{ fontSize: 12 }}
                stroke="#94a3b8"
              />
              <YAxis 
                domain={[0, 100]}
                tick={{ fontSize: 12 }}
                stroke="#94a3b8"
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="confidence"
                stroke="#7c3aed"
                strokeWidth={3}
                dot={(props: any) => {
                  const { cx, cy, payload } = props;
                  return (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={4}
                      fill={getEmotionColor(payload.emotion)}
                      stroke="white"
                      strokeWidth={2}
                    />
                  );
                }}
                activeDot={{ r: 6, stroke: '#7c3aed', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>      <div className="chart-section">
        <h5>{messages.emotionDistribution}</h5><div className="chart-container">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={distributionData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="emotion" 
                tick={{ fontSize: 11 }}
                stroke="#94a3b8"
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#94a3b8"
              />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar 
                dataKey="count" 
                radius={[4, 4, 0, 0]}
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>      <div className="emotion-summary">
        <h5>{messages.recentEmotions}</h5>
        <div className="emotion-tags">
          {emotionHistory.slice(-5).reverse().map((item, index) => (
            <div
              key={`${item.timestamp.getTime()}-${index}`}
              className="emotion-tag"
              style={{
                backgroundColor: getEmotionColor(item.emotion),
                opacity: 1 - (index * 0.15)
              }}
            >
              {item.emotion}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmotionChart;
