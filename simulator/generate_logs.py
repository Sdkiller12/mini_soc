import requests
import time
import random
import json
from datetime import datetime

WEBHOOK_URL = 'http://localhost:3000/alerts/webhook'

ATTACK_TYPES = [
    'SQL Injection',
    'Cross-Site Scripting (XSS)',
    'DDoS',
    'Port Scan',
    'Brute Force',
    'Malware Download'
]

DEVICES = [
    {'id': 1, 'ip': '192.168.1.10'},
    {'id': 2, 'ip': '192.168.1.20'},
    {'id': 3, 'ip': '192.168.1.30'},
]

def generate_random_ip():
    return f"{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}"

def generate_log():
    device = random.choice(DEVICES)
    attack_type = random.choice(ATTACK_TYPES)

    payload = {
        'timestamp': datetime.utcnow().isoformat() + 'Z',
        'deviceId': device['id'],
        'sourceIp': generate_random_ip(),
        'destinationIp': device['ip'],
        'attackType': attack_type,
        'payloadData': f"Raw payload data for {attack_type} from {generate_random_ip()} to {device['ip']}"
    }
    return payload

def main():
    print(f"Starting log simulator. Sending to {WEBHOOK_URL}...")
    while True:
        log_data = generate_log()
        try:
            response = requests.post(WEBHOOK_URL, json=log_data)
            print(f"[{datetime.now()}] Sent log. Status: {response.status_code}")
        except requests.exceptions.RequestException as e:
            print(f"[{datetime.now()}] Failed to send log: {e}")

        # Send a log every 1 to 5 seconds
        time.sleep(random.uniform(1, 5))

if __name__ == '__main__':
    main()
