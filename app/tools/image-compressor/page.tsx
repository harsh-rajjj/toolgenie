'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import RelatedTools from '@/components/RelatedTools';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1048576).toFixed(2) + ' MB';
}

export default function ImageCompressor() {
  const [quality, setQuality] = useState(75);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState('');
  const [compressedUrl, setCompressedUrl] = useState('');
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const compress = async (file: File) => {
    setProcessing(true);
    setOriginalFile(file);
    setOriginalSize(file.size);
    setOriginalUrl(URL.createObjectURL(file));

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) { setProcessing(false); return; }
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) { setProcessing(false); return; }
          setCompressedSize(blob.size);
          setCompressedUrl(URL.createObjectURL(blob));
          setProcessing(false);
        },
        file.type === 'image/png' ? 'image/png' : 'image/jpeg',
        quality / 100
      );
    };
    img.src = URL.createObjectURL(file);
  };

  const handleFile = (files: FileList | null) => {
    if (!files || !files[0]) return;
    const file = files[0];
    if (!file.type.startsWith('image/')) return;
    compress(file);
  };

  const download = () => {
    if (!compressedUrl) return;
    const a = document.createElement('a');
    a.href = compressedUrl;
    const ext = originalFile?.type === 'image/png' ? '.png' : '.jpg';
    a.download = `compressed-${(originalFile?.name || 'image').replace(/\.[^.]+$/, '')}${ext}`;
    a.click();
  };

  const recompress = () => {
    if (originalFile) compress(originalFile);
  };

  const savings = originalSize > 0 ? ((1 - compressedSize / originalSize) * 100) : 0;

  return (
    <div className="tool-page">
      <div className="container">
        <div className="tool-page-header">
          <div className="tool-page-breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Image Compressor</span>
          </div>
          <h1>Image Compressor</h1>
          <p className="tool-page-desc">Compress images up to 90% smaller - all processing in your browser. Your images never leave your device.</p>
        </div>

        <div className="tool-content">
          {!originalUrl ? (
            <div
              className={`drop-zone ${dragging ? 'dragging' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files); }}
              id="image-drop-zone"
            >
              <div className="drop-zone-icon"><i className="fi fi-rr-picture" style={{ fontSize: '2rem' }} /></div>
              <div className="drop-zone-text">Drop your image here or click to browse</div>
              <div className="drop-zone-hint">Supports JPEG, PNG, WebP · Max recommended: 10MB</div>
              <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }}
                onChange={e => handleFile(e.target.files)} />
            </div>
          ) : (
            <>
              {/* Quality Control */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <label className="form-label">Quality: {quality}%</label>
                  <input type="range" className="range-slider" min={10} max={100} value={quality} onChange={e => setQuality(Number(e.target.value))} />
                </div>
                <button className="btn btn-primary" onClick={recompress} disabled={processing}>
                  {processing ? 'Compressing...' : 'Re-compress'}
                </button>
                <button className="btn btn-success" onClick={download} disabled={!compressedUrl || processing}>Download</button>
                <button className="btn btn-secondary" onClick={() => { setOriginalUrl(''); setCompressedUrl(''); setOriginalFile(null); }}>New Image</button>
              </div>

              {/* Savings Badge */}
              {compressedUrl && savings > 0 && (
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <span className="savings-badge">Saved {savings.toFixed(1)}% - {formatFileSize(originalSize - compressedSize)} reduced!</span>
                </div>
              )}

              {/* Comparison */}
              <div className="image-comparison">
                <div className="image-preview-card">
                  <div className="result-label">Original</div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={originalUrl} alt="Original" />
                  <span className="size-badge original">{formatFileSize(originalSize)}</span>
                </div>
                <div className="image-preview-card">
                  <div className="result-label">Compressed</div>
                  {compressedUrl ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={compressedUrl} alt="Compressed" />
                      <span className="size-badge compressed">{formatFileSize(compressedSize)}</span>
                    </>
                  ) : (
                    <div style={{ padding: '80px 0', color: 'var(--text-muted)' }}>
                      {processing ? 'Processing...' : 'Adjust quality and compress'}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="info-section">
          <h2>How Does Image Compression Work?</h2>
          <p>Our image compressor uses the HTML5 Canvas API to re-encode your images at a lower quality setting, significantly reducing file size while maintaining visual quality. All processing happens entirely in your browser - your images are never uploaded to any server.</p>
          <h3>Why Compress Images?</h3>
          <ul>
            <li><strong>Faster websites:</strong> Smaller images load faster, improving user experience and SEO</li>
            <li><strong>Save storage:</strong> Compressed images take less space on your device and cloud storage</li>
            <li><strong>Email attachments:</strong> Stay under email size limits by compressing large photos</li>
            <li><strong>Social media:</strong> Optimized images upload faster to social platforms</li>
          </ul>
        </div>
        <RelatedTools currentSlug="image-compressor" category="image" />
      </div>
    </div>
  );
}
