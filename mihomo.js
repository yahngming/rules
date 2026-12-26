function getNames(proxies, regex) {
	return (regex ? proxies.filter(p => regex.test(p.name)) : proxies).map(p => p.name);
}

let config = ProxyUtils.yaml.safeLoad($content ?? (typeof $files !== 'undefined' ? $files[0] : ""));
let proxies = (config.proxies || []).filter(p => p.type && p.type !== 'select');

for (const p of proxies) {
	if (p?.type === 'trojan' || p?.type === 'vless') {
		delete p.fingerprint;
	}
}

config['proxy-groups'] = (config['proxy-groups'] || []).map(group => {
	group.proxies = group.proxies || [];
	if (['DEFAULT'].includes(group.name)) {group.proxies.push(...getNames(proxies));}
	if (['DOWNLOAD'].includes(group.name)) {group.proxies.push(...getNames(proxies, /自建|实验|日用|0\./i));}
	if (['EMBY'].includes(group.name)) {group.proxies.push(...getNames(proxies, /自建|实验|日用|0\./i));}
	if (['GAME'].includes(group.name)) {group.proxies.push(...getNames(proxies));}
	if (['US'].includes(group.name)) {group.proxies.push(...getNames(proxies, /🇺🇸/i));}
	if (['WHITE'].includes(group.name)) {group.proxies.push(...getNames(proxies, /自建/i));}
	return group;
});

$content = ProxyUtils.yaml.dump(config);
