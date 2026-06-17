import { useState, useEffect } from 'react';

const App = () => {
  const [bruto, setBruto] = useState(() => localStorage.getItem('bruto') || '');
  const [cargas, setCargas] = useState(() => localStorage.getItem('cargas') || '');
  const [afp, setAfp] = useState(() => localStorage.getItem('afp') || '');
  const [salud, setSalud] = useState(() => localStorage.getItem('salud') || '');
  
  const [resultado, setResultado] = useState(() => localStorage.getItem('resultado') || null);
  const [estado, setEstado] = useState(() => localStorage.getItem('estado') || '');

  useEffect(() => {
    localStorage.setItem('bruto', bruto);
    localStorage.setItem('cargas', cargas);
    localStorage.setItem('afp', afp);
    localStorage.setItem('salud', salud);
    
    if (resultado) {
      localStorage.setItem('resultado', resultado);
      localStorage.setItem('estado', estado);
    } else {
      localStorage.removeItem('resultado');
      localStorage.removeItem('estado');
    }
  }, [bruto, cargas, afp, salud, resultado, estado]);

  const calcular = (e) => {
    e.preventDefault(); 

    if (!bruto || !cargas || !afp || !salud) {
      alert('Por favor complete todos los campos');
      return;
    }

    const brutoNum = parseFloat(bruto);
    const cargasNum = parseInt(cargas, 10);
    const afpNum = parseFloat(afp);
    const saludNum = parseFloat(salud);

    if (brutoNum <= 0 || afpNum <= 0 || saludNum < 0 || cargasNum < 0) {
      alert('Por favor ingrese valores válidos (mayores a cero donde corresponda)');
      return;
    }

    const sueldoLiquido = brutoNum - (brutoNum * (afpNum / 100)) - saludNum + (cargasNum * 10000);

    let clasificacion = '';
    if (sueldoLiquido > 1500000) {
      clasificacion = 'Sueldo Alto';
    } else if (sueldoLiquido >= 750000 && sueldoLiquido <= 1500000) {
      clasificacion = 'Sueldo Promedio';
    } else {
      clasificacion = 'Sueldo Base / Bajo';
    }

    setResultado(sueldoLiquido.toFixed(0));
    setEstado(clasificacion);
  };

  const limpiar = () => {
    setBruto('');
    setCargas('');
    setAfp('');
    setSalud('');
    setResultado(null);
    setEstado('');
  };

  const obtenerColor = () => {
    if (estado === 'Sueldo Alto') return 'secondary';
    if (estado === 'Sueldo Promedio') return 'warning';
    if (estado === 'Sueldo Base / Bajo') return 'danger';
    return 'info'; 
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Simulador de Sueldo Líquido</h3>
            </div>

            <div className="card-body">
              <form onSubmit={calcular}>
                
                <div className="mb-3">
                  <label className="form-label">Sueldo Bruto ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={bruto}
                    onChange={(e) => setBruto(e.target.value)}
                    step="1"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Cargas Familiares (Cantidad)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={cargas}
                    onChange={(e) => setCargas(e.target.value)}
                    step="1"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Porcentaje AFP (%)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={afp}
                    onChange={(e) => setAfp(e.target.value)}
                    step="0.01"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Salud (Monto / UF en $)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={salud}
                    onChange={(e) => setSalud(e.target.value)}
                    step="1"
                  />
                </div>

                <div className="d-flex gap-2 mt-4">
                  <button type="submit" className="btn btn-primary w-50">
                    Calcular
                  </button>
                  <button type="button" className="btn btn-secondary w-50" onClick={limpiar}>
                    Limpiar
                  </button>
                </div>

              </form>

              {resultado && (
                <div className={`alert alert-${obtenerColor()} mt-4`}>
                  <h5 className="alert-heading">Resultado:</h5>
                  <p className="mb-0">
                    <strong>Sueldo Líquido Estimado:</strong> ${resultado}
                  </p>
                  <p className="mb-0">
                    <strong>Categoría:</strong> {estado}
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;