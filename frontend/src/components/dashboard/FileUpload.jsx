import { useState, useRef, useCallback } from 'react';

const FileUpload = ({ onFileSelect, accept = '.pdf,.docx,.doc', maxSizeMB = 5 }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const validateFile = (file) => {
    const allowedTypes = ['application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'];
    const allowedExts = ['.pdf', '.docx', '.doc'];
    const ext = '.' + file.name.split('.').pop().toLowerCase();

    if (!allowedTypes.includes(file.type) && !allowedExts.includes(ext)) {
      return 'Only PDF and Word documents (.pdf, .docx, .doc) are allowed';
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      return `File size must be under ${maxSizeMB}MB`;
    }
    return null;
  };

  const handleFile = useCallback((file) => {
    setError('');
    const err = validateFile(file);
    if (err) {
      setError(err);
      return;
    }
    setSelectedFile(file);
    onFileSelect(file);
  }, [onFileSelect]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    setSelectedFile(null);
    setError('');
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getFileIcon = (name) => {
    const ext = name?.split('.').pop()?.toLowerCase();
    if (ext === 'pdf') return '📄';
    if (ext === 'docx' || ext === 'doc') return '📝';
    return '📎';
  };

  return (
    <div className="w-full">
      {!selectedFile ? (
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`
            relative cursor-pointer rounded-2xl border-2 border-dashed p-8
            flex flex-col items-center justify-center gap-4 text-center
            transition-all duration-300 min-h-[180px]
            ${isDragging
              ? 'border-brand-500 bg-brand-500/10 scale-[1.01]'
              : 'border-white/15 hover:border-brand-500/50 hover:bg-white/3 bg-white/2'}
          `}
        >
          {/* Upload icon */}
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
            isDragging ? 'bg-brand-500/20' : 'bg-white/5'
          }`}>
            <svg className={`w-6 h-6 transition-colors duration-300 ${isDragging ? 'text-brand-400' : 'text-white/40'}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>

          <div>
            <p className="font-display font-600 text-white/80 text-base mb-1">
              {isDragging ? 'Drop your resume here' : 'Upload your resume'}
            </p>
            <p className="text-white/40 font-body text-sm">
              Drag & drop or <span className="text-brand-400 underline underline-offset-2">browse files</span>
            </p>
            <p className="text-white/25 font-mono text-xs mt-2">PDF, DOCX — up to {maxSizeMB}MB</p>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleChange}
            className="hidden"
          />
        </div>
      ) : (
        /* Selected file display */
        <div className="glass p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-2xl flex-shrink-0">
            {getFileIcon(selectedFile.name)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-600 text-white/90 text-sm truncate">{selectedFile.name}</p>
            <p className="text-white/40 font-mono text-xs mt-0.5">{formatSize(selectedFile.size)}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
              <div className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
              <span className="text-brand-400 text-xs font-mono">Ready</span>
            </div>
            <button
              onClick={handleRemove}
              className="p-1.5 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 transition-all"
              title="Remove file"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-3 flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
          <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-red-400 text-sm font-body">{error}</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
