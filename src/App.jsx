import React, { useState, useEffect } from 'react';
import {
    Cloud, Sun, Wind, Droplets, Navigation, History, Waves, Search,
    Settings, Bell, ChevronRight, Thermometer, MapPin, Clock, ArrowUp, ArrowDown, Info, SunDim
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { weatherService } from './services/WeatherService';

const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <button className={`nav-btn ${active ? 'active' : ''}`} onClick={onClick}>
        <Icon size={20} />
        <span>{label}</span>
    </button>
);

const MetricCard = ({ icon: Icon, label, value, unit, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="glass-card"
    >
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase' }}>{label}</span>
            <Icon size={16} />
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginTop: '8px' }}>
            <span style={{ fontSize: '1.8rem', fontWeight: '700' }}>{value}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{unit}</span>
        </div>
    </motion.div>
);

function App() {
    const [activeTab, setActiveTab] = useState('current');
    const [searchQuery, setSearchQuery] = useState('New York');
    const [units, setUnits] = useState('m');
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeather = async () => {
        if (!searchQuery) return;
        setLoading(true);
        setError(null);
        try {
            let data;
            switch (activeTab) {
                case 'current': data = await weatherService.getCurrent(searchQuery, units); break;
                case 'forecast': data = await weatherService.getForecast(searchQuery, 7, units); break;
                case 'historical': data = await weatherService.getHistorical(searchQuery, '2024-01-01', units); break;
                case 'marine': data = await weatherService.getMarine(searchQuery, units); break;
                case 'location': data = await weatherService.lookupLocation(searchQuery); break;
                default: data = await weatherService.getCurrent(searchQuery, units);
            }
            if (data.error) {
                if (data.error.code === 609 || data.error.code === 105 || data.error.code === 615) {
                    setWeatherData({ ...data, isRestricted: true });
                    return;
                }
                throw new Error(data.error.info || 'API Transmission Error');
            }
            setWeatherData(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchWeather(); }, [activeTab, units]);

    return (
        <div className="app-shell">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="logo-container">
                    <div className="logo-icon"><Cloud color="white" /></div>
                    <div className="logo-text">
                        <span className="logo-main">SKYCAST</span>
                        <span className="logo-sub">Intelligence</span>
                    </div>
                </div>

                <nav className="nav-section">
                    <div className="nav-label">Dashboard</div>
                    <NavItem icon={Navigation} label="Real-time" active={activeTab === 'current'} onClick={() => setActiveTab('current')} />
                    <NavItem icon={Sun} label="Projections" active={activeTab === 'forecast'} onClick={() => setActiveTab('forecast')} />

                    <div className="nav-label">Archives</div>
                    <NavItem icon={History} label="Historical" active={activeTab === 'historical'} onClick={() => setActiveTab('historical')} />
                    <NavItem icon={Waves} label="Maritime" active={activeTab === 'marine'} onClick={() => setActiveTab('marine')} />
                    <NavItem icon={MapPin} label="Global Grid" active={activeTab === 'location'} onClick={() => setActiveTab('location')} />
                </nav>

                <div className="glass-card" style={{ marginTop: 'auto', padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900' }}>BH</div>
                        <div>
                            <p style={{ fontSize: '14px', fontWeight: '700' }}>Bhuvaneshwari</p>
                            <p style={{ fontSize: '10px', color: 'var(--accent-cyan)' }}>ROOT ADMIN</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main View */}
            <main className="main-view">
                <header className="top-bar">
                    <div className="search-container">
                        <Search className="search-icon" size={20} />
                        <input
                            className="search-input"
                            placeholder="Enquire coordinates (City, Region, ZIP)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && fetchWeather()}
                        />
                        <button className="search-btn" onClick={fetchWeather}>Analyze</button>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '12px', display: 'flex' }}>
                            {['m', 's', 'f'].map(u => (
                                <button
                                    key={u}
                                    onClick={() => setUnits(u)}
                                    style={{
                                        padding: '8px 12px',
                                        borderRadius: '8px',
                                        border: 'none',
                                        fontSize: '10px',
                                        fontWeight: '800',
                                        cursor: 'pointer',
                                        background: units === u ? 'var(--primary-glow)' : 'transparent',
                                        color: units === u ? '#fff' : 'var(--text-secondary)'
                                    }}
                                >
                                    {u.toUpperCase()}
                                </button>
                            ))}
                        </div>
                        <div className="glass-card" style={{ padding: '12px', borderRadius: '12px' }}><Bell size={20} /></div>
                    </div>
                </header>

                <section className="content-viewport custom-scrollbar">
                    {loading ? (
                        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '50px', height: '50px', border: '3px solid var(--primary-glow)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                        </div>
                    ) : error ? (
                        <div className="glass-card" style={{ margin: '4rem auto', maxWidth: '500px', textAlign: 'center', padding: '3rem' }}>
                            <Info size={48} color="#ef4444" style={{ marginBottom: '1rem' }} />
                            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Scan Interrupted</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{error}</p>
                            <button className="search-btn" style={{ position: 'static' }} onClick={fetchWeather}>Retry Protocol</button>
                        </div>
                    ) : weatherData ? (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab + searchQuery}
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="dashboard-grid"
                            >
                                {weatherData.isRestricted ? (
                                    <div className="hero-card fade-in" style={{ gridColumn: 'span 12', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: '500px' }}>
                                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(6,182,212,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                                            <Settings size={40} className="animate-pulse" color="var(--accent-cyan)" />
                                        </div>
                                        <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem' }}>Advanced Intelligence Locked</h2>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', marginBottom: '3rem' }}>
                                            Features like {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Projections and Historical Archives are available on our Enterprise nodes.
                                            The current satellite uplink is restricted to standard monitoring.
                                        </p>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button className="search-btn" style={{ position: 'static', padding: '1rem 3rem' }}>Upgrade Connection</button>
                                            <button className="nav-btn" style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem 2rem' }} onClick={() => setActiveTab('current')}>Review Standard Data</button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="hero-card fade-in">
                                            <div style={{ position: 'relative', zIndex: 2 }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                                                    <span style={{ fontSize: '10px', background: 'rgba(6,182,212,0.1)', color: 'var(--accent-cyan)', padding: '4px 12px', borderRadius: '99px', fontWeight: '800' }}>LIVE_DATA</span>
                                                </div>
                                                <h1 style={{ fontSize: '5rem', fontWeight: '900', letterSpacing: '-0.05em' }}>{weatherData.location?.name}</h1>
                                                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <MapPin size={18} /> {weatherData.location?.region}, {weatherData.location?.country}
                                                </p>

                                                <div style={{ display: 'flex', alignItems: 'center', gap: '4rem', marginTop: '4rem' }}>
                                                    <div>
                                                        <span style={{ fontSize: '8rem', fontWeight: '900', display: 'block', lineHeight: 1 }}>{weatherData.current?.temperature}°</span>
                                                        <span style={{ fontSize: '1.5rem', color: 'var(--accent-cyan)', fontWeight: '600' }}>{weatherData.current?.weather_descriptions?.[0]}</span>
                                                    </div>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                            <Wind color="var(--accent-cyan)" />
                                                            <div>
                                                                <p style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: '800' }}>WIND_VELOCITY</p>
                                                                <p style={{ fontSize: '1.2rem', fontWeight: '700' }}>{weatherData.current?.wind_speed} km/h</p>
                                                            </div>
                                                        </div>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                            <item className="flex items-center gap-3">
                                                                <Droplets color="var(--accent-cyan)" />
                                                                <div>
                                                                    <p style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: '800' }}>HUMIDITY_LEVEL</p>
                                                                    <p style={{ fontSize: '1.2rem', fontWeight: '700' }}>{weatherData.current?.humidity}%</p>
                                                                </div>
                                                            </item>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div style={{ position: 'absolute', right: '-10%', top: '-10%', width: '600px', height: '600px', background: 'var(--primary-glow)', opacity: 0.1, filter: 'blur(100px)', borderRadius: '50%' }} />
                                        </div>

                                        <div className="side-info">
                                            <div className="glass-card" style={{ flex: 1 }}>
                                                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}><Clock size={20} /> Temporal Data</h3>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                                    {[
                                                        { l: 'Local Time', v: weatherData.location?.localtime?.split(' ')[1] },
                                                        { l: 'Timezone', v: weatherData.location?.timezone_id },
                                                        { l: 'Observation', v: weatherData.current?.observation_time },
                                                        { l: 'Pressure', v: weatherData.current?.pressure + ' hPa' }
                                                    ].map((item, i) => (
                                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.l}</span>
                                                            <span style={{ fontSize: '12px', fontWeight: '700' }}>{item.v}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="metric-grid">
                                            <MetricCard icon={Info} label="Visibility" value={weatherData.current?.visibility} unit="km" delay={0.1} />
                                            <MetricCard icon={Thermometer} label="Feels Like" value={weatherData.current?.feelslike} unit="°" delay={0.2} />
                                            <MetricCard icon={SunDim} label="UV Index" value={weatherData.current?.uv_index} unit="Lvl" delay={0.3} />
                                            <MetricCard icon={ArrowUp} label="Precipitation" value={weatherData.current?.precip} unit="mm" delay={0.4} />
                                        </div>
                                    </>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    ) : (
                        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                            <Navigation size={80} style={{ marginBottom: '2rem' }} />
                            <h2 style={{ fontSize: '2.5rem', fontWeight: '900' }}>SYSTEM_STANDBY</h2>
                            <p>Enter coordinates to initiate satellite uplink</p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;
