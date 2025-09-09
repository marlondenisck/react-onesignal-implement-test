import { useEffect, useState } from 'react'
import OneSignal from 'react-onesignal';
import './App.css'

function App() {
  const [notificationPermission, setNotificationPermission] = useState('default');
  // const [isSendingNotification, setIsSendingNotification] = useState(false);

  useEffect(() => {
    // Ensure this code runs only on the client side
    if (typeof window !== 'undefined') {
      OneSignal.init({
       appId: "",
        safari_web_id: "",
        notifyButton: {
          enable: false,
        },
        allowLocalhostAsSecureOrigin: true,
      }).then(() => {
        // OneSignal.Debug.setLogLevel("trace");
        console.log(OneSignal.Notifications.permission)
        // Verificar o estado atual da permissão
      
          setNotificationPermission(prev => OneSignal.Notifications.permission);
       
      });
    }
  }, []);

  const handleEnableNotifications = async () => {
    try {
      // Solicitar permissão para notificações
      const result = await OneSignal.Notifications.requestPermission();
      console.log("Resultado da permissão:", result);
      setNotificationPermission(result);
      
      if (result) {
        console.log("Notificações permitidas!");
        // Você pode registrar o usuário ou executar outras ações aqui
      } else {
        console.log("Permissão para notificações negada");
      }
    } catch (error) {
      console.error("Erro ao solicitar permissão:", error);
    }
  };
  
  

  return (
    <div>
      <h1>Hello, world!</h1>
      
      {notificationPermission !== true && (
        <button onClick={handleEnableNotifications}>
          Ativar Notificações Push
        </button>
      )}
      
      {notificationPermission === true && (
        <>
          <p>Notificações push estão ativadas!</p>
          
        
        </>
      )}
      
      {/* Rest of your page content */}
    </div>
  );
}

export default App