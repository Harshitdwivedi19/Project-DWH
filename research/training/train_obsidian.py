import numpy as np,json
from pathlib import Path
rng=np.random.default_rng(19)
# Contextual policy: four contexts, six actions; soft targets retain variety.
T=np.array([[.12,.04,.35,.06,.38,.05],[.12,.49,.06,.18,.05,.10],[.29,.06,.08,.39,.05,.13],[.22,.04,.04,.04,.06,.60]])
X=np.c_[np.eye(4),np.ones(4)]
W=rng.normal(0,.2,(8,5)); O=rng.normal(0,.2,(6,9))
def forward():
 h=np.tanh(X@W.T); z=np.c_[h,np.ones(4)]; l=z@O.T; p=np.exp(l-l.max(axis=1,keepdims=True)); return h,z,p/p.sum(axis=1,keepdims=True)
initial=forward()[2].copy()
for i in range(1500):
 h,z,p=forward(); d=(T-p)/4; dw=((d@O[:,:8])*(1-h*h)).T@X; O+=.15*d.T@z; W+=.15*dw
h,z,p=forward()
result=dict(contexts=['Cursor nearby','Toy available','Elevated surface','Quiet surroundings'],actions=['Explore','Steal toy','Chase cursor','Jump','Seek affection','Rest'],w=W.tolist(),o=O.tolist(),probabilities=p.tolist(),target=T.tolist(),epochs=1500,training='supervised soft-target policy initialization',mean_absolute_error=float(abs(p-T).mean()))
Path('/mnt/data/obsidian-policy.json').write_text(json.dumps(result,indent=2));print(np.round(p*100,1));print(result['mean_absolute_error'])
