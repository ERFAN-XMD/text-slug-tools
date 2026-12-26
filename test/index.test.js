const test=require('node:test');const assert=require('node:assert/strict');const{slugify,extractHashtags,truncate}=require('../src');
test('slugifies title',()=>assert.equal(slugify('WhatsApp Bot: Pairing Code!'),'whatsapp-bot-pairing-code'));
test('extracts tags',()=>assert.deepEqual(extractHashtags('Hi #AI #AI #Bot'),['#AI','#Bot']));
test('truncates',()=>assert.equal(truncate('hello world',8),'hello w…'));
