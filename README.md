Full Stack IoT-based mold detector that uses SHT-41 sensors onboarded on ESP32 to measure the temperature and humidity of the location. 
Humidity and temperature values are sent to a Fast Api based backend using the MQTT broker. Fast Api backend processes these values, stores them in 
PostgreSQL database, and calculate the chances of the possible mold at a certain location. The possibility of the mold and certain other values are displayed
in a human-friendly way on the app's dashboard using Next.js (TypeScript).
