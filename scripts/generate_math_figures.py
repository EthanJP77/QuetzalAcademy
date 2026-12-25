"""Reproducible exact scientific figures. No remote assets or image generation."""
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Arc, Rectangle
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'dist/assets/figures'
import argparse, tempfile
parser=argparse.ArgumentParser()
parser.add_argument('--preview-dir',type=Path,default=Path(tempfile.gettempdir())/'quetzal-math-preview')
PREVIEW=parser.parse_args().preview_dir
PAPER='#eeeee6'; INK='#233b31'; JADE='#4e8466'; OCHRE='#b18a49'; BLUE='#607b96'
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':16,'text.color':INK,'axes.labelcolor':INK,
    'xtick.color':INK,'ytick.color':INK,'axes.edgecolor':INK,'axes.titleweight':'medium',
    'axes.titlesize':18,'axes.labelsize':16,'xtick.labelsize':14,'ytick.labelsize':14,
    'mathtext.fontset':'dejavusans','svg.fonttype':'path','svg.hashsalt':'quetzal-math-v8',
    'savefig.facecolor':PAPER,'figure.facecolor':PAPER,'axes.facecolor':PAPER})

def base(title,xlabel,ylabel,figsize=(7.2,5.6)):
    fig,ax=plt.subplots(figsize=figsize,layout='constrained')
    ax.set_title(title,loc='left',pad=20)
    ax.set_xlabel(xlabel,labelpad=10); ax.set_ylabel(ylabel,labelpad=10)
    for side in ('top','right'):ax.spines[side].set_visible(False)
    ax.grid(color=INK,alpha=.1,linewidth=.8)
    ax.set_axisbelow(True)
    return fig,ax

def arrow(ax,start,end,color=JADE,lw=3):
    ax.annotate('',xy=end,xytext=start,arrowprops=dict(arrowstyle='-|>',color=color,lw=lw,mutation_scale=20),zorder=5)

def save(fig,name):
    OUT.mkdir(parents=True,exist_ok=True); PREVIEW.mkdir(parents=True,exist_ok=True)
    fig.savefig(OUT/(name+'.svg'),metadata={'Date':None,'Creator':'Quetzal Academy · original scientific figure'})
    fig.savefig(PREVIEW/(name+'.png'),dpi=110)
    plt.close(fig)

# 1. Complex plane: exact vector, radius and polar argument.
fig,ax=base('Un complejo también es una dirección','Parte real','Parte imaginaria')
ax.set_aspect('equal'); ax.set_xlim(-4.6,2.5);ax.set_ylim(-1,4.8)
ax.axhline(0,color=INK,lw=1);ax.axvline(0,color=INK,lw=1)
ax.plot([-3,-3],[0,3],color=BLUE,ls=(0,(4,4)),lw=1.6)
ax.plot([0,-3],[3,3],color=BLUE,ls=(0,(4,4)),lw=1.6)
arrow(ax,(0,0),(-3,3));ax.scatter([-3],[3],color=JADE,s=80,zorder=6)
ax.text(-3.7,3.55,r'$z=-3+3i$',fontsize=20)
ax.text(-3.45,1.05,r'$|z|=3\sqrt{2}$',fontsize=18,rotation=-45,color=JADE)
ax.add_patch(Arc((0,0),2.5,2.5,theta1=0,theta2=135,color=OCHRE,lw=2))
ax.text(.13,1.25,r'$3\pi/4$',fontsize=18,color=OCHRE)
ax.set_xticks([-3,0,2]);ax.set_yticks([0,3]);save(fig,'math-complex')

# 2. Euclidean orthogonal projection: exact right triangle and residual.
fig,ax=base('Separar una dirección y su residuo','Componente horizontal','Componente vertical')
ax.set_aspect('equal');ax.set_xlim(-.6,4.7);ax.set_ylim(-.6,5.5)
ax.axhline(0,color=INK,lw=1);ax.axvline(0,color=INK,lw=1)
arrow(ax,(0,0),(3,4),JADE);arrow(ax,(0,0),(3,0),OCHRE);arrow(ax,(3,0),(3,4),BLUE)
ax.add_patch(Rectangle((2.73,0),.27,.27,fill=False,color=INK,lw=1.4))
ax.scatter([3],[4],s=70,color=JADE,zorder=7)
ax.text(1,3.65,r'$\mathbf{u}=(3,4)$',fontsize=20,color=JADE)
ax.text(.45,-.42,r'$\operatorname{proj}\mathbf{u}=(3,0)$',fontsize=16,color=OCHRE)
ax.text(3.22,1.7,r'$\mathbf{e}=(0,4)$',fontsize=16,color=BLUE)
ax.text(.1,4.95,r'$\mathbf{u}=\operatorname{proj}\mathbf{u}+\mathbf{e}$',fontsize=19)
ax.set_xticks([0,3]);ax.set_yticks([0,4]);save(fig,'math-projection')

# 3. Ellipse exactly matching the worked example, equal unit scales.
t=np.linspace(0,2*np.pi,600)
fig,ax=base('Una elipse: centro y dos semiejes',r'$x$',r'$y$')
ax.set_aspect('equal');ax.set_xlim(-4.3,8.7);ax.set_ylim(-5.8,4.8)
ax.axhline(0,color=INK,lw=1,alpha=.5);ax.axvline(0,color=INK,lw=1,alpha=.5)
ax.plot(2+5*np.cos(t),-1+3*np.sin(t),color=JADE,lw=3)
ax.plot([-3,7],[-1,-1],ls='--',color=OCHRE,lw=1.5)
ax.plot([2,2],[-4,2],ls='--',color=BLUE,lw=1.5)
ax.scatter([2,-3,7],[-1,-1,-1],s=[55,40,40],color=[INK,JADE,JADE],zorder=5)
ax.text(2.35,-1.8,r'$C=(2,-1)$',fontsize=17)
ax.text(3.7,-.65,r'$a=5$',color=OCHRE,fontsize=18)
ax.text(2.35,.65,r'$b=3$',color=BLUE,fontsize=18)
ax.text(-3.6,3.35,r'$\dfrac{(x-2)^2}{25}+\dfrac{(y+1)^2}{9}=1$',fontsize=22)
ax.set_xticks([-3,0,2,7]);ax.set_yticks([-4,-1,0,2]);save(fig,'math-conics')

# 4. Rate integrated with actual units, exact area 9 L.
x=np.linspace(0,3,400)
fig,ax=base('De una tasa al volumen acumulado','Tiempo (min)','Caudal (L/min)')
ax.set_xlim(0,3.45);ax.set_ylim(0,7.3)
ax.fill_between(x,0,2*x,color=JADE,alpha=.19)
ax.plot(x,2*x,color=JADE,lw=3)
ax.plot([3,3],[0,6],color=INK,ls='--',alpha=.5)
ax.text(.2,6.35,r'$q(t)=2t$',color=JADE,fontsize=23)
ax.text(1.25,1.25,r'$\Delta V=\int_0^3 2t\,dt=9\ \mathrm{L}$',fontsize=21)
ax.set_xticks([0,1,2,3]);ax.set_yticks([0,2,4,6]);save(fig,'math-integral')

# 5. Contours of the exact quadratic, gradient vector at (1,2) at true scale.
fig,ax=base('El gradiente es perpendicular\na una curva de nivel',r'$x$',r'$y$',(7.2,6.5))
x=np.linspace(-3.6,4.3,400);y=np.linspace(-.7,7.1,400);X,Y=np.meshgrid(x,y)
cont=ax.contour(X,Y,X*X+Y*Y,levels=[1,5,10,20,40],colors=JADE,alpha=.65,linewidths=1.5)
ax.clabel(cont,inline=True,fontsize=14,fmt=lambda v:rf'$f={v:g}$')
ax.set_aspect('equal');ax.set_xlim(-3.6,4.3);ax.set_ylim(-.7,7.1)
ax.axhline(0,color=INK,lw=1,alpha=.4);ax.axvline(0,color=INK,lw=1,alpha=.4)
arrow(ax,(1,2),(3,6),OCHRE,lw=3)
ax.scatter([1],[2],s=75,color=INK,zorder=7)
ax.text(1.4,1.1,r'$P=(1,2)$',fontsize=18)
ax.text(-3.2,6.3,r'$f=x^2+y^2$',fontsize=22)
ax.text(-3.2,5.55,r'$\nabla f(P)=(2,4)$',fontsize=20,color=OCHRE)
ax.plot([-.3,2.3],[2.65,1.35],color=BLUE,lw=1.8,ls='--')
ax.set_xticks([-2,0,2,4]);ax.set_yticks([0,2,4,6]);save(fig,'math-gradient')

# 6. Normal density in physical units. Shaded probability is exactly defined by the interval.
fig,ax=base('Estandarizar: cambiar el centro y la escala','Medición','Densidad')
x=np.linspace(30,70,800);p=np.exp(-.5*((x-50)/5)**2)/(5*np.sqrt(2*np.pi))
mask=(x>=50)&(x<=60)
ax.plot(x,p,color=JADE,lw=3);ax.fill_between(x,0,p,where=mask,color=OCHRE,alpha=.28)
for v in (50,60):ax.axvline(v,color=INK,ls='--',lw=1.4,alpha=.6)
ax.set_xlim(30,70);ax.set_ylim(0,.098)
ax.text(31,.088,r'$\mu=50,\quad\sigma=5$',fontsize=22)
ax.text(53,.064,r'$z=\dfrac{60-50}{5}=2$',fontsize=20)
ax.text(31,.015,'El área representa\nuna probabilidad.',fontsize=17)
ax.set_xticks([35,40,45,50,55,60,65]);ax.set_yticks([0,.04,.08]);save(fig,'math-normal')
print('6 exact SVG figures and 6 QA previews generated.')
