import React, { useEffect, useRef, useState } from 'react';
import { X, Zap, ZapOff, RefreshCw, Upload, Camera, AlertCircle } from 'lucide-react';
import jsQR from 'jsqr';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanSuccess: (rawQrData: string) => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({
  isOpen,
  onClose,
  onScanSuccess
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [torchOn, setTorchOn] = useState<boolean>(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, facingMode]);

  const startCamera = async () => {
    setErrorMessage('');
    try {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }

      const newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      setStream(newStream);
      setHasCameraPermission(true);

      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.play();
        requestAnimationFrame(tick);
      }
    } catch (err: any) {
      console.warn('Camera access error:', err);
      setHasCameraPermission(false);
      setErrorMessage('Camera access not granted or unavailable. You can also upload a QR image.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setTorchOn(false);
  };

  const toggleTorch = async () => {
    if (!stream) return;
    const track = stream.getVideoTracks()[0];
    if (track && 'applyConstraints' in track) {
      try {
        const nextState = !torchOn;
        await (track as any).applyConstraints({
          advanced: [{ torch: nextState }]
        });
        setTorchOn(nextState);
      } catch (e) {
        console.warn('Torch constraint not supported on this device:', e);
      }
    }
  };

  const switchCamera = () => {
    setFacingMode(prev => (prev === 'environment' ? 'user' : 'environment'));
  };

  const tick = () => {
    if (!videoRef.current || !canvasRef.current || videoRef.current.readyState !== videoRef.current.HAVE_ENOUGH_DATA) {
      if (isOpen) requestAnimationFrame(tick);
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    if (ctx) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: 'dontInvert'
      });

      if (code && code.data) {
        stopCamera();
        onScanSuccess(code.data);
        return;
      }
    }

    if (isOpen) {
      requestAnimationFrame(tick);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height);
          if (code && code.data) {
            stopCamera();
            onScanSuccess(code.data);
          } else {
            alert('Could not detect a valid QR code in this image. Please try another image.');
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#1F2937] flex flex-col justify-between p-4 sm:p-6 select-none animate-in fade-in">
      
      {/* Top Controls */}
      <div className="flex items-center justify-between z-20 text-white">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
            <Camera size={16} />
          </div>
          <span className="text-sm font-semibold font-display tracking-tight">QR Scanner</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={toggleTorch}
            className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center hover:bg-white/25 transition-all text-white"
            title="Toggle Flashlight"
          >
            {torchOn ? <ZapOff size={18} /> : <Zap size={18} />}
          </button>

          <button
            onClick={switchCamera}
            className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center hover:bg-white/25 transition-all text-white"
            title="Switch Camera"
          >
            <RefreshCw size={18} />
          </button>

          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center hover:bg-white/25 transition-all text-white"
            title="Close"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Center Video Viewport with Scanner Reticle */}
      <div className="relative flex-1 my-4 rounded-[20px] overflow-hidden bg-black flex items-center justify-center">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Framing Reticle */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 border-2 border-[#7895B2]/80 rounded-[24px] shadow-2xl z-10 flex items-center justify-center overflow-hidden">
          {/* Laser scanning beam */}
          <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-[#7895B2] to-transparent shadow-[0_0_12px_#7895B2] animate-scan-line" />
          
          {/* Reticle Corner Brackets */}
          <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-white rounded-tl-[6px]" />
          <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-white rounded-tr-[6px]" />
          <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-white rounded-bl-[6px]" />
          <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-white rounded-br-[6px]" />
        </div>

        {/* Fallback Error message if camera is blocked */}
        {errorMessage && (
          <div className="absolute bottom-6 mx-4 p-4 rounded-[14px] bg-[#1F2937]/90 backdrop-blur-md border border-white/10 text-white text-xs text-center z-20 space-y-2 max-w-xs">
            <AlertCircle size={20} className="text-amber-400 mx-auto" />
            <p>{errorMessage}</p>
          </div>
        )}
      </div>

      {/* Bottom Instructions & File Upload Fallback */}
      <div className="space-y-3 text-center z-20">
        <p className="text-xs sm:text-sm font-sans text-white/80">
          Align the credential QR inside the frame
        </p>

        <div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center space-x-2 text-xs font-semibold text-white/90 bg-white/15 backdrop-blur-md px-4 py-2 rounded-full hover:bg-white/25 transition-all"
          >
            <Upload size={14} />
            <span>Upload QR Image from Gallery</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileUpload}
          />
        </div>
      </div>

    </div>
  );
};
