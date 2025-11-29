import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonItem, IonThumbnail, IonLabel, IonList } from '@ionic/react';
import { useEffect, useState } from 'react';
import './Tab2.css';

//la interfaz de como estructuraremos la informacion con la API
interface Country {
  name: {
    common: string;
  };
  flags: {
    png: string;
    alt: string;
  };
}

const Tab2: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        // Traemos los 3 paises
        const [gtResponse, svResponse, hnResponse] = await Promise.all([
          fetch('https://restcountries.com/v3.1/alpha/gt'),
          fetch('https://restcountries.com/v3.1/alpha/sv'),
          fetch('https://restcountries.com/v3.1/alpha/hn')
        ]);
        
        const [gtData, svData, hnData] = await Promise.all([
          gtResponse.json(),
          svResponse.json(),
          hnResponse.json()
        ]);
        
        // Los ordenamos
        setCountries([gtData[0], svData[0], hnData[0]]);
      } catch (error) {
        console.error('Error fetching countries:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle style={{"fontSize": "2rem", "textAlign": "center", "fontWeight": "bold", "marginBottom": "10px"}}>Países</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>Cargando países...</div>
        ) : (
          <IonList>
            {countries.map((country, index) => (
              <IonItem key={index}>
                <IonLabel className="custom-label">{country.name.common}</IonLabel>
                <IonThumbnail slot="end">
                  <img 
                    src={country.flags.png} 
                    alt={country.flags.alt || `Bandera de ${country.name.common}`} 
                  />
                </IonThumbnail>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
