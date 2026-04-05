import { useRef } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';
import { Certificate } from '../context/AppContext';
import { Download, X, Award, BookOpen } from 'lucide-react';

interface CertificateModalProps {
  certificate: Certificate | null;
  userName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CertificateModal({ certificate, userName, open, onOpenChange }: CertificateModalProps) {
  const certRef = useRef<HTMLDivElement>(null);

  if (!certificate) return null;

  const handlePrint = () => {
    const printContents = certRef.current?.innerHTML ?? '';
    const win = window.open('', '_blank', 'width=900,height=650');
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Certificate of Completion — ${certificate.courseTitle}</title>
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { font-family: Georgia, 'Times New Roman', serif; background: #fff; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
            .cert-wrap { width: 860px; padding: 20px; }
            ${CERT_STYLES}
          </style>
        </head>
        <body><div class="cert-wrap">${printContents}</div></body>
      </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); }, 500);
  };

  const issuedDate = new Date(certificate.issuedAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  const certId = certificate.id.replace('cert_', '').slice(0, 8).toUpperCase();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50">
          <h2 className="font-semibold text-gray-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" /> Certificate of Completion
          </h2>
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={handlePrint} className="bg-blue-600 hover:bg-blue-700">
              <Download className="w-4 h-4 mr-1.5" /> Download / Print
            </Button>
            <Button size="sm" variant="ghost" onClick={() => onOpenChange(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Certificate */}
        <div className="p-6 bg-gray-100">
          <div ref={certRef}>
            <div style={{
              background: 'linear-gradient(135deg, #fefefe 0%, #f8f4e8 100%)',
              border: '3px solid #c9a227',
              borderRadius: '8px',
              padding: '48px 56px',
              position: 'relative',
              fontFamily: 'Georgia, serif',
              boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
            }}>
              {/* Corner ornaments */}
              {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  [pos.includes('top') ? 'top' : 'bottom']: '8px',
                  [pos.includes('left') ? 'left' : 'right']: '8px',
                  width: '32px', height: '32px',
                  border: '2px solid #c9a227',
                  borderRadius: '2px',
                }} />
              ))}

              {/* Header */}
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '8px' }}>
                  <div style={{ width: '32px', height: '32px', background: '#2563eb', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: 'white', fontSize: '18px', fontWeight: 'bold', fontFamily: 'sans-serif' }}>L</span>
                  </div>
                  <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#1e3a5f', fontFamily: 'Georgia, serif', letterSpacing: '1px' }}>LearnHub</span>
                </div>
                <div style={{ height: '2px', background: 'linear-gradient(to right, transparent, #c9a227, transparent)', margin: '12px auto', width: '60%' }} />
                <p style={{ fontSize: '13px', color: '#888', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'sans-serif' }}>
                  Certificate of Completion
                </p>
              </div>

              {/* Body */}
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <p style={{ fontSize: '15px', color: '#555', marginBottom: '16px', fontFamily: 'sans-serif' }}>
                  This is to certify that
                </p>
                <p style={{
                  fontSize: '36px', fontWeight: 'bold', color: '#1e3a5f',
                  borderBottom: '2px solid #c9a227', display: 'inline-block',
                  paddingBottom: '4px', marginBottom: '16px',
                  fontFamily: 'Georgia, serif',
                }}>
                  {userName}
                </p>
                <p style={{ fontSize: '15px', color: '#555', marginBottom: '12px', fontFamily: 'sans-serif' }}>
                  has successfully completed the course
                </p>
                <p style={{
                  fontSize: '22px', fontWeight: 'bold', color: '#2563eb',
                  margin: '0 auto', maxWidth: '80%', lineHeight: '1.3',
                  fontFamily: 'Georgia, serif',
                }}>
                  {certificate.courseTitle}
                </p>
                <p style={{ fontSize: '14px', color: '#777', marginTop: '8px', fontFamily: 'sans-serif' }}>
                  Instructed by <strong style={{ color: '#444' }}>{certificate.instructor}</strong>
                </p>
              </div>

              {/* Footer */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '40px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ height: '2px', width: '160px', background: '#c9a227', marginBottom: '6px' }} />
                  <p style={{ fontSize: '13px', color: '#555', fontFamily: 'sans-serif' }}>{certificate.instructor}</p>
                  <p style={{ fontSize: '11px', color: '#888', fontFamily: 'sans-serif' }}>Course Instructor</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '60px', height: '60px', border: '3px solid #c9a227', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 4px',
                  }}>
                    <span style={{ fontSize: '24px' }}>🏆</span>
                  </div>
                  <p style={{ fontSize: '11px', color: '#888', fontFamily: 'sans-serif' }}>Achievement Seal</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ height: '2px', width: '160px', background: '#c9a227', marginBottom: '6px' }} />
                  <p style={{ fontSize: '13px', color: '#555', fontFamily: 'sans-serif' }}>{issuedDate}</p>
                  <p style={{ fontSize: '11px', color: '#888', fontFamily: 'sans-serif' }}>Date of Completion</p>
                </div>
              </div>

              {/* Certificate ID */}
              <p style={{ textAlign: 'center', fontSize: '10px', color: '#bbb', marginTop: '20px', fontFamily: 'monospace' }}>
                Certificate ID: {certId} · LearnHub · verify.learnhub.com/{certId}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Shared styles for print window
const CERT_STYLES = `
  .cert-outer { background: linear-gradient(135deg, #fefefe, #f8f4e8); border: 3px solid #c9a227; border-radius: 8px; padding: 48px 56px; position: relative; }
`;
