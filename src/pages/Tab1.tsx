import { IonContent, IonPage, IonGrid, IonRow, IonButton, IonRouterLink } from '@ionic/react';
import './Tab1.css';

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonContent className="ion-padding">
        <IonGrid style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '50px' }}>
          <IonRow>
            <h1 style={{ fontFamily: 'Arial, sans-serif', fontSize: '3rem' }}>Home</h1>
          </IonRow>
          <IonRow>
            <h2 style={{ fontFamily: 'Arial, sans-serif', fontSize: '2rem' }}>Angel Adrian Santizo Polanco - 23001520</h2>
          </IonRow>
          <IonRow>
            {/* Botón para ir a tab2 */}
            <IonRouterLink routerLink="/tab2">
              <IonButton size='large'>Cargar</IonButton>
            </IonRouterLink>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
