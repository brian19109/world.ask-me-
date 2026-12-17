"""Compare exported audio to the vocal master at the start, edit, relay, chorus and end."""
import argparse,json,os,re,subprocess as sp
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import correlate
root=Path(__file__).resolve().parents[2]
s=argparse.ArgumentParser()
s.add_argument('video', type=Path)
s.add_argument('--audio',type=Path,default=root/'media/master.flac')
s.add_argument('--ffmpeg',default=os.environ.get('FFMPEG_PATH','ffmpeg'))
args=s.parse_args()
ff=args.ffmpeg
source,sr=sf.read(args.audio,dtype='float32',always_2d=True)
source=source.mean(1)
def dec(*opts):
 return sp.run([ff,'-hide_banner','-v','error','-i',str(args.video),*opts],stdout=sp.PIPE,check=True).stdout
packed=np.frombuffer(dec('-map','0:a:0','-ac','1','-ar',str(sr),'-f','f32le','-'),'<f4')
assert abs(len(packed)-len(source))<2048
for start in [0.09,4.5,21,35.7,45,51.4,55.6,66.48,68.14,73.74,74.3,77,79.285,100.6,113,116.5,121.5,122.23,123.81,125.04,126.08,127.59,129.61,131.38,144.77,145.29,147.8,157.36,160.12,164.77,165.3,167.19,170.63,175.22,175.83,177.51,179.63,180.55,181.87,182.76,184.02,186.16,190.,196.2,199.51,204.86]:
 l=round(sr*start);n=2*sr;padding=round(sr*.042)
 x=source[l:l+n];y=packed[l-padding:l+n+padding]
 lag=int(np.argmax(correlate(y,x,mode='valid',method='fft')))-padding
 corr=np.corrcoef(x,packed[l+lag:l+lag+n])[0,1]
 print(f'{start:.2f}  offset {lag/sr*1000:.3f} ms   correlation {corr:.5f}')
 assert abs(lag)<=.001*sr and corr>.964
meta=sp.run([ff,'-hide_banner','-i',str(args.video)],capture_output=True).stderr.decode('utf8',errors='replace')
stream=next(e for e in meta.splitlines() if 'Video: ' in e)
assert '60 fps' in stream and ('3840x2160' in stream or '1920x1080' in stream)
if '3840x2160' in stream:
 assert 'bt709, progressive' in stream and '48000 Hz, stereo' in meta
 assert 'High' in stream
assert not re.search(r'start 0\.0*[1-9]',stream)
print(stream)
print('Verified audio and video stream starts.')
