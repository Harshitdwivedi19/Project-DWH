import numpy as np,json
from pathlib import Path
rng=np.random.default_rng(21)
features=['cursor_proximity','cursor_speed','toy_available','toy_reachable','jump_reachable','edge_risk','energy','trust','novelty','collision_risk']
actions=['Explore','Steal toy','Chase cursor','Jump','Seek affection','Rest','Retreat','Balance']
def dataset(n):
 x=rng.random((n,10)); p,s,t,r,j,e,en,tr,no,c=x.T
 mask=np.ones((n,8),bool);mask[:,1]=(t>.35)&(r>.45);mask[:,2]=(p>.25)&(s<.8);mask[:,3]=(j>.55)&(e<.65)&(c<.65);mask[:,4]=(p>.4)&(s<.45)
 z=np.stack([1+2*no+en-2*c, 1+3*t+2*r+en, 1+3*p+en-3*s, 1+3*j+en-3*e-2*c, 1+3*p+3*tr-4*s, 5*(1-en)+1-p, 5*p*s+3*c-1, 6*e+2*c-1],axis=1)
 z=np.where(mask,z,-1e9);q=np.exp(z-z.max(1,keepdims=True));q/=q.sum(1,keepdims=True);return x,mask,q
X,M,T=dataset(24000); V,VM,VT=dataset(4000); U,UM,UT=dataset(6000)
W=rng.normal(0,.25,(10,16)); b=np.zeros(16); O=rng.normal(0,.25,(16,8)); d=np.zeros(8);params=[W,b,O,d];m=[np.zeros_like(a) for a in params];v=[a.copy() for a in m]
def forward(x,mask):
 h=np.tanh(x@W+b);z=np.where(mask,h@O+d,-1e9);p=np.exp(z-z.max(1,keepdims=True));return h,p/p.sum(1,keepdims=True)
def metrics(x,mask,t):
 p=forward(x,mask)[1];return {'top1_agreement':float((p.argmax(1)==t.argmax(1)).mean()),'mae_percentage_points':float(abs(p-t).mean()*100),'invalid_probability_max':float(np.where(mask,0,p).max())}
initial=metrics(U,UM,UT)
for k in range(1,5001):
 i=rng.integers(len(X),size=256);x=X[i];h,p=forward(x,M[i]);g=(p-T[i])/len(i);a=(g@O.T)*(1-h*h);gr=[x.T@a,a.sum(0),h.T@g,g.sum(0)]
 for l,(par,grad) in enumerate(zip(params,gr)):
  m[l]=.9*m[l]+.1*grad;v[l]=.999*v[l]+.001*grad**2;par-=.003*(m[l]/(1-.9**k))/(np.sqrt(v[l]/(1-.999**k))+1e-8)
result=dict(version='21',features=features,actions=actions,architecture=[10,16,8],weights=[a.tolist() for a in params],parameter_count=sum(a.size for a in params),training_samples=len(X),validation_samples=len(V),test_samples=len(U),steps=5000,initial_test=initial,validation=metrics(V,VM,VT),test=metrics(U,UM,UT),mask_rules='steal: toy_available>.35 and toy_reachable>.45; chase: cursor_proximity>.25 and cursor_speed<.8; jump: jump_reachable>.55 and edge_risk<.65 and collision_risk<.65; affection: cursor_proximity>.4 and cursor_speed<.45',training='synthetic soft-target supervised policy; not physics reinforcement learning')
Path(__file__).with_name('obsidian-policy-v21.json').write_text(json.dumps(result,indent=2));print({k:result[k] for k in ['parameter_count','initial_test','validation','test']})
