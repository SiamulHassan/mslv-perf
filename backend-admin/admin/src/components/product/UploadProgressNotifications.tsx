import React from 'react';

interface UploadProgressNotificationsProps {
  uploadProgress: { [key: string]: number };
}

const UploadProgressNotifications: React.FC<UploadProgressNotificationsProps> = ({
  uploadProgress
}) => {
  if (Object.keys(uploadProgress).length === 0) return null;

  return (
    <div className='fixed bottom-4 right-4 max-w-sm'>
      {Object.entries(uploadProgress).map(([id, progress]) => (
        <div
          key={id}
          className={`mb-2 p-3 rounded-lg ${
            progress === 100
              ? 'bg-doneColor text-white'
              : progress === -1
                ? 'bg-cancelColor text-white'
                : 'bg-editColor text-white'
          }`}
        >
          {progress === 100
            ? 'Image uploaded successfully!'
            : progress === -1
              ? 'Upload failed. Please try again.'
              : `Uploading... ${Math.round(progress)}%`}
        </div>
      ))}
    </div>
  );
};

export default UploadProgressNotifications;