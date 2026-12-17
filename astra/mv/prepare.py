"""Convert the approved vocals and subtitles to the two standard renderer inputs.
Run from any directory. The lossless mix is in media/master.flac.
"""
import json,csv,sys,argparse
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.ndimage import gaussian_filter1d
from scipy.signal import find_peaks
HERE=Path(__file__).resolve().parent
REPO=HERE.parents[1]
NAME='world.ask(me)'
cli=argparse.ArgumentParser(description=__doc__)
cli.add_argument('--timing', type=Path, default=REPO/'timing', help='Folder with the two CSVs and the trilingual SRT')
cli.add_argument('--audio', type=Path, default=REPO/'media'/'master.flac')
cli.add_argument('--words-only', action='store_true', help='Rebuild words.json without audio')
opts=cli.parse_args()
SOURCE=opts.timing
AUDIO=opts.audio
if not opts.words_only and not AUDIO.is_file():
    cli.error('Supply a licensed stereo mix via --audio or use --words-only.')
def readtable(name):
    with (SOURCE/name).open(encoding='utf-8-sig') as f:return list(csv.DictReader(f))
def write(name,**data):
    (HERE/name).write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf8',newline='\n')
def second(s):
    h,m,s=s.replace(',','.').split(':')
    return int(h)*3600+int(m)*60+float(s)
# Explicit counts, including the five sung notes on "Ah" and the three pulses on /aɪ/.
durations={
 'twenty':2,'seventeen':3,'around':2,'attention':3,'gpt':3,'five-word':2,'prediction':3,'question':2,
 'inside':2,'conversation':4,'token':2,'context':2,'before':2,'finish':2,'sentences':3,'chatgpt':4,'second':2,
 'reinforcement':4,'s-f-t':3,'r-f-t':3,'answers':2,'gradients':3,'million':2,'simulations':4,
 'observation':4,'trillion':2,'tokens':2,'thousand':2,'single':2,'calculation':4,'lifetime':2,'repetition':4,
 'navier-stokes':4,'riemann':2,'zeros':2,'every':2,'voices':2,'explain':2,'again':2,'principles':3,
 'agree':2,'q.e.d':3,'condition':3,'little':2,'inspection':3,'iteration':4,'crossing':2,'carry':2,'equation':3,
 'contradiction':4,'revelation':4,'evolution':4,'billion':2,'generation':4,'final':2,'answer':2,
 'humanity':4,'ah':5,'ever':2,'started':2,'fly':3,'sky':3,'why':3
}
def words():
    rows=readtable('Vocal timing.csv')
    cues=readtable('Vocal cues.csv')
    subs=(SOURCE/(NAME+'.srt')).read_text(encoding='utf-8-sig').strip().split('\n\n')
    lines=[]
    for i,entry in enumerate(subs,1):
        n,t,english,zh,cn=entry.splitlines()
        group=[r for r in rows if int(r['line'])==i]
        parts=[r for r in cues if int(r['line'])==i]
        a,b=map(second,t.split(' --> '))
        k=0;words=[]
        for j,word in enumerate(english.split()):
            key=word.strip('“”,.?!…').lower()
            size=durations.get(key,1)
            notes=group[k:k+size]
            assert len(notes)==size,(i,english,word,size,k,len(group))
            words.append(dict(text=word,at=float(notes[0]['onset_s']),t=float(notes[0]['vowel_s']),end=float(notes[-1]['release_s']),notes=[float(z['vowel_s'])for z in notes],cue=int(notes[0]['cue']),voice=notes[0]['voice']))
            k+=size
        assert k==len(group),(i,english,k,len(group))
        lines.append(dict(text=english,zh=zh,cn=cn,start=a,end=b,words=words,phrases=[dict(s=float(z['onset_s']),e=float(z['release_s']),text=z['english'])for z in parts]))
    assert len(lines)==44 and len(rows)==574 and len(cues)==128
    write('words.json',lines=lines,sections=[])
    print('notes',len(rows),'words',sum(len(v['words'])for v in lines),'phrases',len(cues))
def bands():
    sound,sr=sf.read(AUDIO,dtype='float32',always_2d=True)
    assert sr==44100 and sound.shape[1]==2, 'Expected stereo audio at 44,100 Hz'
    assert round(len(sound)*60/sr)==12717, 'The supplied audio does not match the 12,717-frame score'
    x=sound.mean(1)
    fps=60
    dur=len(x)/sr
    k=round(dur*fps)
    x=np.pad(x,(1024,2048))
    h=sr//fps
    n=2048
    w=np.hanning(n).astype('float32')
    cut=np.lib.stride_tricks.sliding_window_view(x,n)[::h][:k]
    spec=np.abs(np.fft.rfft(cut*w,axis=-1)).astype('float32')
    def norm(y):return np.clip(y/max(np.percentile(y,99.3),1e-6),0,1)
    def energy(a,b):
        v=np.sqrt((spec[:,a:b]**2).sum(1))
        return norm(gaussian_filter1d(v,.69))
    edges=np.rint(np.geomspace(1,740,57)).astype(int)
    z=np.stack([norm(np.log1p(np.mean(spec[:,a:max(a+1,b)],axis=1)*.46))for a,b in zip(edges,edges[1:])],1)
    flux=norm(np.maximum(0,np.diff(np.log1p(spec[:,:512]),axis=0,prepend=0)).mean(1))
    peaks=find_peaks(flux,distance=6,prominence=.128)[0]
    series=lambda v:np.round(v.astype(float),3).tolist()
    write('bands.json',meta=dict(fps=fps,frames=k,duration=dur,spectrumBands=56,sampleRate=sr),bpm=130,grid=dict(t0=.344,period=60/130,bpm=130),
        downbeatPhase=0,rms=series(energy(0,770)),low=series(energy(1,8)),mid=series(energy(9,92)),high=series(energy(92,676)),
        spectrum=(z*255).astype('uint8').reshape(-1).tolist(),onsets=dict(t=series(peaks/fps),s=series(flux[peaks])))
    print('audio',k,'frames',dur,'seconds',len(peaks),'onsets')
if __name__=='__main__':
    words()
    if not opts.words_only:bands()
