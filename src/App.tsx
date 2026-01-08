import { useEffect, useState } from "react";
import Container from "./components/Container";
import ListItem from "./components/ListItem";

const App = () => {
  const [notificationGranted, setNotificationGranted] = useState("default");

  useEffect(() => {
    if (!("Notification" in window)) {
      console.log("Notifications are not supported");
    } else {
      if (Notification.permission == "granted") {
        setNotificationGranted("granted");
      } else if (Notification.permission == "denied") {
        setNotificationGranted("denied");
      } else {
        setNotificationGranted("default");
      }
    }
  }, []);

  const requestNotificationPermission = async () => {
    const permission = await Notification.requestPermission();

    if (permission == "granted") {
      setNotificationGranted("granted");
    } else if (permission == "denied") {
      setNotificationGranted("denied");
    } else {
      setNotificationGranted("default");
    }
  };

  return (
    <div className="w-screen h-screen overflow-y-scroll p-2 bg-linear-to-br from-primary from-20% via-accent via-60% to-secondary">
      {notificationGranted != "granted" ? (
        <div className="h-full flex justify-center items-center">
          <Container>
            <h1 className="text-xl text-white font-bold text-center font-play ">
              Welcome to Tech24 SLA Monitor System
            </h1>
            {notificationGranted == "default" ? (
              <p className="text-center">
                In order to use this system you need to turn on notification.
              </p>
            ) : (
              <p className="text-center">
                You disabled the notification you have to enable it manually by
                clicking the lock or the "i" icon on the search bar the reset
                permissions. or by going to the browser settings &gt; Privacy
                and Security &gt; Site Settings &gt; Permissions &gt;
                Notification then remove this website from not allowed list.
                Then refresh the page.
              </p>
            )}
            <button
              className="bg-primary text-white px-4 py-2 rounded-xl shadow-lg shadow-black/30"
              onClick={requestNotificationPermission}
            >
              Turn On
            </button>
          </Container>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <Container className={"rounded-full py-4 flex flex-row items-center"}>
            <img src="/tech24.png" className="w-15" />
            <p className="text-white text-xl font-play">Tech 24 SLA Monitor</p>
          </Container>

          <Container className="px-3">
            <h1 className="font-play text-white text-2xl font-bold">
              Cases List
            </h1>
            <ListItem />
            <ListItem />
            <ListItem />
            <ListItem />
            <ListItem />
            <ListItem />
          </Container>
        </div>
      )}
    </div>
  );
};

export default App;
