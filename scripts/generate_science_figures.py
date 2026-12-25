"""Reproducible original scientific figures for Quetzal Academy.

Requires only numpy and matplotlib. SVGs contain paths, not remote fonts/assets.
PNG previews go to the optional --preview-dir, never to the shipped bundle.
"""
from pathlib import Path
import argparse
import math
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyArrowPatch
from mpl_toolkits.mplot3d import proj3d

ROOT = Path(__file__).resolve().parents[1]
PAPER, INK, JADE, OCHRE, MUTED = "#eeeee6", "#233b31", "#4e8466", "#b18a49", "#829088"
plt.rcParams.update({
    "figure.facecolor": PAPER, "axes.facecolor": PAPER,
    "text.color": INK, "axes.labelcolor": INK, "xtick.color": INK,
    "ytick.color": INK, "axes.edgecolor": MUTED,
    "font.family": "DejaVu Sans", "font.size": 13,
    "axes.titlesize": 16, "axes.labelsize": 13,
    "xtick.labelsize": 11, "ytick.labelsize": 11,
    "svg.fonttype": "path", "svg.hashsalt": "quetzal-science-v8",
    "axes.spines.top": False, "axes.spines.right": False,
    "mathtext.fontset": "dejavusans", "savefig.facecolor": PAPER,
})

def save(fig, name, desc, preview):
    destination = ROOT / "dist/assets/figures" / f"science-{name}.svg"
    destination.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(destination, metadata={"Date": None, "Title": desc,
        "Creator": "Quetzal Academy — original Matplotlib figure",
        "Description": desc})
    if preview:
        preview.mkdir(parents=True, exist_ok=True)
        fig.savefig(preview / f"science-{name}.png", dpi=150)
    plt.close(fig)

def measurement(preview):
    x = np.arange(1, 6)
    y = np.array([12.10, 12.30, 12.20, 12.15, 12.25])
    assert np.isclose(np.mean(y), 12.2)
    fig, ax = plt.subplots(figsize=(5.5, 4.5))
    fig.subplots_adjust(left=.16, right=.98, top=.89, bottom=.21)
    ax.errorbar(x, y, yerr=.05, fmt="o", markersize=8, color=JADE,
                ecolor=JADE, capsize=5, lw=2)
    ax.axhline(np.mean(y), color=OCHRE, lw=2)
    ax.text(1.05, 12.215, r"Media: $12.20\ \mathrm{cm}$", fontsize=13, color=INK)
    ax.set(xticks=x, xlim=(.6, 5.4), ylim=(11.99, 12.41),
           xlabel="Número de medición", ylabel="Longitud (cm)", title="Medir incluye incertidumbre")
    ax.grid(axis="y", color=MUTED, alpha=.18)
    fig.text(.5, .025, "Barras: ±0.05 cm de incertidumbre\ninstrumental indicada",
             ha="center", va="bottom", fontsize=10, color=INK)
    save(fig,"measurement","Cinco mediciones de longitud; media 12.20 cm e incertidumbre instrumental indicada de ±0.05 cm por lectura.",preview)

def electric(preview):
    xx = np.linspace(-2.5,2.5,141)
    yy = np.linspace(-1.8,1.8,111)
    X,Y = np.meshgrid(xx,yy)
    Ex,Ey,V = np.zeros_like(X),np.zeros_like(X),np.zeros_like(X)
    mask = np.zeros_like(X,dtype=bool)
    for charge,pos in [(1,-1),(-1,1)]:
        dx,dy = X-pos,Y
        radius = np.hypot(dx,dy)
        mask |= radius<.17
        radius=np.maximum(radius,.001)
        Ex+=9*charge*dx/radius**3
        Ey+=9*charge*dy/radius**3
        V+=9*charge/radius
    Ex=np.ma.array(Ex,mask=mask); Ey=np.ma.array(Ey,mask=mask)
    V=np.ma.array(V,mask=mask)
    fig,ax=plt.subplots(figsize=(5.5,4.2),layout="constrained")
    ax.streamplot(xx,yy,Ex,Ey,color=JADE,density=.73,linewidth=1.05,arrowsize=1)
    levels=[-12,-6,-3,0,3,6,12]
    contours=ax.contour(X,Y,V,levels=levels,colors=OCHRE,linewidths=.8,linestyles="dashed",alpha=.85)
    ax.clabel(contours,levels=[-6,0,6],fmt=lambda v:f"{int(v)} V",fontsize=10)
    for pos,sign in [(-1,"+"),(1,"−")]:
        ax.add_patch(Circle((pos,0),.135,facecolor=INK,edgecolor=PAPER,zorder=5))
        ax.text(pos,0,sign,color=PAPER,ha="center",va="center",fontsize=18,zorder=6)
        ax.text(pos,-.34,f"{sign}1 nC",ha="center",fontsize=11,
            bbox={"facecolor":PAPER,"edgecolor":"none","pad":1},zorder=6)
    ax.set(xlabel="Posición x (m)",ylabel="Posición y (m)",
           title="Campo y potencial de un dipolo",xlim=(-2.5,2.5),ylim=(-1.8,1.8),aspect="equal")
    save(fig,"electric","Campo eléctrico de dos cargas puntuales ±1 nanocoulomb separadas 2 metros; flechas verdes de campo y contornos ocres de potencial en volts. Se excluyen las singularidades.",preview)

def wave(preview):
    x=np.linspace(0,2,401)
    a=np.sin(2*np.pi*x)
    fig,axes=plt.subplots(2,1,figsize=(5.5,5.0),sharex=True,layout="constrained")
    for ax,phase,title in zip(axes,[0,np.pi],["En fase: las amplitudes se suman","En oposición: se compensan"]):
        b=np.sin(2*np.pi*x+phase)
        total=a+b
        ax.axhline(0,color=MUTED,lw=.8)
        ax.plot(x,a,color=OCHRE,lw=1.8,alpha=.8,label="Onda 1")
        ax.plot(x,b,color=MUTED,lw=1.8,ls="--",label="Onda 2")
        ax.plot(x,total,color=JADE,lw=3,label="Suma")
        ax.set(ylim=(-2.45,2.45),yticks=[-2,0,2],ylabel="Desplazamiento\n(unidades A)")
        ax.set_title(title,fontsize=13,loc="left")
        ax.grid(alpha=.12)
    axes[0].legend(ncol=3,frameon=False,loc="lower center",bbox_to_anchor=(.5,1.05),fontsize=10)
    axes[1].set_xlabel(r"Posición $x/\lambda$")
    assert np.max(np.abs(a+np.sin(2*np.pi*x+np.pi)))<1e-12
    save(fig,"wave","Dos pares de ondas de igual amplitud A y longitud de onda; suma constructiva con amplitud 2A y suma destructiva ideal con fase relativa de pi radianes.",preview)

def thermo(preview):
    n,R,T=1,8.314,300
    volume=np.linspace(10,30,400) # litres
    pressure=n*R*T/volume # kPa because kPa L = J
    vi,vf=12,24
    part=np.linspace(vi,vf,200)
    work=n*R*T*np.log(vf/vi)
    assert math.isclose(work,1728.8476977,rel_tol=1e-9)
    fig,ax=plt.subplots(figsize=(5.5,4.2),layout="constrained")
    ax.plot(volume,pressure,color=JADE,lw=3)
    ax.fill_between(part,n*R*T/part,0,color=JADE,alpha=.16)
    ax.vlines([vi,vf],0,n*R*T/np.array([vi,vf]),color=MUTED,lw=1,ls="--")
    ax.scatter([vi,vf],n*R*T/np.array([vi,vf]),s=45,color=INK,zorder=4)
    ax.annotate("Expansión",xy=(20,n*R*T/20),xytext=(13,275),
        arrowprops={"arrowstyle":"->","color":INK},fontsize=12)
    ax.text(18,45,r"$W=nRT\ln(V_f/V_i)$"+"\n"+f"{work/1000:.3f} kJ",ha="center",fontsize=13)
    ax.set(xlabel="Volumen (L)",ylabel="Presión absoluta (kPa)",title="Isoterma: 1 mol a 300 K",
        xlim=(9,31),ylim=(0,300),xticks=[12,18,24,30],yticks=[0,100,200,300])
    ax.grid(alpha=.12)
    save(fig,"thermo","Gas ideal: un mol a 300 kelvin; curva P=nRT/V en kilopascals y litros. Expansión reversible de 12 a 24 litros, con trabajo nRT ln(2) de 1.729 kilojoules representado por el área.",preview)

def molecule(preview):
    # Unit vectors to tetrahedron vertices. Every dot product equals -1/3.
    vertices=np.array([[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],dtype=float)/np.sqrt(3)
    assert np.allclose((vertices@vertices.T)[np.triu_indices(4,1)],-1/3)
    angle=math.degrees(math.acos(-1/3))
    fig=plt.figure(figsize=(5.5,4.3),layout="constrained")
    ax=fig.add_subplot(111,projection="3d")
    for i,v in enumerate(vertices):
        ax.plot([0,v[0]],[0,v[1]],[0,v[2]],color=MUTED,lw=6,zorder=2)
        ax.scatter(*v,s=900,c=JADE,edgecolors=INK,linewidths=1,depthshade=False,zorder=3)
        ax.text(*v,"H",fontsize=16,ha="center",va="center",color=PAPER,zorder=8)
    ax.scatter(0,0,0,s=1500,c=INK,edgecolors=PAPER,linewidths=1,depthshade=False,zorder=7)
    ax.text(0,0,.13,"C",fontsize=17,color=PAPER,ha="center",va="center",zorder=10)
    ax.set(xlim=(-1,1),ylim=(-1,1),zlim=(-1,1),box_aspect=(1,1,1))
    ax.view_init(elev=18,azim=35)
    ax.set_axis_off()
    ax.set_title("Metano: geometría tetraédrica",fontsize=16,pad=0)
    fig.text(.5,.085,rf"Ángulo H–C–H ideal: {angle:.2f}°",ha="center",fontsize=14)
    fig.text(.5,.025,"Modelo de conectividad; radios atómicos ilustrativos",ha="center",fontsize=10)
    save(fig,"molecule","Metano CH4 con cuatro vectores de enlace tetraédricos unitarios; sus productos escalares son -1/3 y todos los ángulos H-C-H valen 109.47 grados. Los radios dibujados no están a escala.",preview)

def spectrum(preview):
    fig,ax=plt.subplots(figsize=(5.5,4.4),layout="constrained")
    levels={n:-13.6/n**2 for n in range(1,5)}
    for n,e in levels.items():
        ax.hlines(e,.5,2.5,color=JADE,lw=2.5)
        ax.text(2.65,e,f"n = {n}",ha="left",va="center",fontsize=12)
    ax.axhline(0,color=MUTED,ls="--",lw=1)
    ax.text(.55,.45,"Ionización: 0 eV",fontsize=12)
    ax.annotate("",xy=(1.4,levels[2]),xytext=(1.4,levels[3]),
        arrowprops={"arrowstyle":"-|>","mutation_scale":20,"color":OCHRE,"lw":2.7})
    energy=levels[3]-levels[2]
    ax.text(.6,-5.8,rf"$n=3\rightarrow2$"+"\n"+rf"$E_\gamma={energy:.3f}\ \mathrm{{eV}}$",fontsize=14,color=INK)
    ax.set(xlim=(.2,3.5),ylim=(-14.6,1.4),xticks=[],yticks=[-13.6,-10,-5,0],ylabel="Energía del estado (eV)",
           title="Hidrógeno: energías permitidas")
    ax.spines["bottom"].set_visible(False)
    ax.grid(axis="y",alpha=.10)
    save(fig,"spectrum","Niveles de hidrógeno E_n=-13.6/n² electronvolts para n de uno a cuatro, con ionización en cero. Emisión en transición 3 a 2: fotón de 1.889 electronvolts.",preview)

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--preview-dir",type=Path)
    args=parser.parse_args()
    for fn in (measurement,electric,wave,thermo,molecule,spectrum):
        fn(args.preview_dir)
    print("Generated six original scientific SVGs.")
