const { name = "aio", type = "collection" } = $arguments || {};

function getTags(proxies, regex) {
	return (regex ? proxies.filter(p => regex.test(p.tag)) : proxies).map(p => p.tag);
}

let config = JSON.parse($files[0]);
let proxies = await produceArtifact({ name, type, platform: "sing-box", produceType: "internal" });

for (const p of proxies) {
	if ((p?.type === 'trojan' || p?.type === 'vless') && p.tls && typeof p.tls === 'object') {
		delete p.tls.certificate_sha256;
		delete p.tls.certificate_public_key_sha256;
	}
}

config.outbounds.push(...proxies);
config.outbounds.map(i => {
	if (['default'].includes(i.tag)) {i.outbounds.push(...getTags(proxies));}
	if (['download'].includes(i.tag)) {i.outbounds.push(...getTags(proxies, /自建|实验|日用|0\./i));}
	if (['emby'].includes(i.tag)) {i.outbounds.push(...getTags(proxies, /自建|实验|日用|0\./i));}
	if (['game'].includes(i.tag)) {i.outbounds.push(...getTags(proxies));}
	if (['us'].includes(i.tag)) {i.outbounds.push(...getTags(proxies, /🇺🇸/i));}
	if (['white'].includes(i.tag)) {i.outbounds.push(...getTags(proxies, /自建/i));}
});

$content = JSON.stringify(config, null, 2);
