import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { useParams } from 'react-router-dom';

function MarkdownViewer() {
  const [markdownContent, setMarkdownContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { fileName } = useParams();

  useEffect(() => {
    const fetchMarkdown = async () => {
      try {
        setLoading(true);
        // 从docs目录加载markdown文件
        const response = await fetch(`/docs/${fileName || 'api'}.md`);
        if (!response.ok) {
          throw new Error(`Failed to fetch ${fileName || 'api'}.md`);
        }
        const content = await response.text();
        setMarkdownContent(content);
        setError(null);
      } catch (err) {
        setError(err.message);
        setMarkdownContent('');
      } finally {
        setLoading(false);
      }
    };

    fetchMarkdown();
  }, [fileName]);

  if (loading) {
    return <div className="markdown-viewer loading">加载文档中...</div>;
  }

  if (error) {
    return <div className="markdown-viewer error">错误: {error}</div>;
  }

  return (
    <div className="markdown-viewer">
      <ReactMarkdown>{markdownContent}</ReactMarkdown>
    </div>
  );
}

export default MarkdownViewer;