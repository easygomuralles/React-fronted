import './home.css';
import user from '../../assets/home_image/usuario.png';
import mantenimiento from '../../assets/home_image/mantenimiento.png';
import alerta from '../../assets/home_image/alerta.png';
import totalpc from '../../assets/home_image/total_pc.png';
import boton_Verde from '../../assets/home_image/boton.png';
import enlinea from '../../assets/home_image/enlinea.png';
import pc from '../../assets/home_image/pc.png'; 
import desconectados from '../../assets/home_image/desconectados.png';
import configuracion from '../../assets/home_image/configuraciones.png'; 


const InfoCard = (props) => {

    const isImagePath = typeof props.icon === 'string' && props.icon.includes('/');

    const iconContent = props.icon.length > 2 || isImagePath
        ? (
            <img 
                src={props.icon} 
                alt={props.title} 
                className="info-card-image" 
            />
          )
        : (
            <span 
                role="img" 
                aria-label={props.title}
                style={{ fontSize: '2rem' }}
            >
                {props.icon}
            </span>
          );

    return (
        <div className="info-card">
            <span className="card-icon">{iconContent}</span> 
            <h3 className="card-title">{props.title}</h3>
            <p className="card-value">{props.value}</p>
        </div>
    );
};

function Home() {

    const userData = {
        totalUsers: 45,
        activeUsers: 38,
        pendingApprovals: 2,
    };

    const pcData = {
        totalPCs: 62,
        onlinePCs: 55,
        offlinePCs: 7,
        maintenancePCs: 3,
    };

    return (
        <div className="home-container">
            <header className="home-header">
                <div className="header-image">
                    <img 
                        src={pc} 
                        alt="Icono principal PC" 
                        className="icon_header" 
                    />
                </div>
                
                <div className="header-content">
                    <h1>
                        Bienvenido al Panel de Gestión de Equipos 
                        <img 
                            src={configuracion} 
                            alt="configuración" 
                            className="header-title-icon" 
                        />
                    </h1>
                    <p>Resumen rápido del estado actual de usuarios y equipos en el sistema.</p>
                </div>
            </header>
            
            <main className="dashboard-content">
           
                <section className="dashboard-section user-section">
                    <h2>  <img 
                            src={pc} 
                            alt="configuración" 
                            className="header-title-icon" 
                        />
                         Resumen de Usuarios</h2>
                    <div className="card-grid">
                        <InfoCard title="Total Registrados" value={userData.totalUsers} icon={user} />
                        <InfoCard title="Activos Hoy" value={userData.activeUsers} icon={boton_Verde} />
                        <InfoCard title="Pendientes" value={userData.pendingApprovals} icon={alerta} />
                    </div>
                </section>

                <section className="dashboard-section pc-section">
                    <h2>   <img 
                            src={configuracion} 
                            alt="configuración" 
                            className="header-title-icon" 
                        />
                        Resumen de Equipos </h2>
                    <div className="card-grid">
                        <InfoCard title="Total de PCs" value={pcData.totalPCs} icon={totalpc} /> 
                        <InfoCard title="En Línea" value={pcData.onlinePCs} icon={enlinea} />
                        <InfoCard title="Fuera de Línea" value={pcData.offlinePCs} icon={desconectados} />
                        <InfoCard title="En Mantenimiento" value={pcData.maintenancePCs} icon={mantenimiento} />
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Home;