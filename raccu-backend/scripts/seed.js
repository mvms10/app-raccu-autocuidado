import mongoose from 'mongoose';
import Item from '../src/models/Item.js';
import storeItems from '../data/store-items.json' assert { type: 'json' };

async function seedDatabase() {
  try {
    console.log('🌱 Iniciando seed do banco de dados...');

    // Conecta ao banco
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/raccu');
    console.log('✅ Conectado ao MongoDB');

    // Limpa itens existentes
    await Item.deleteMany({});
    console.log('🗑️  Itens antigos removidos');

    // Insere novos itens
    await Item.insertMany(storeItems);
    console.log(`✅ ${storeItems.length} itens inseridos na loja`);

    // Estatísticas
    const stats = await Item.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    console.log('\n📊 Estatísticas da loja:');
    stats.forEach(stat => {
      console.log(`  ${stat._id}: ${stat.count} itens`);
    });

    const premiumCount = await Item.countDocuments({ premium_only: true });
    console.log(`  Premium: ${premiumCount} itens`);

    const totalCount = await Item.countDocuments();
    console.log(`  Total: ${totalCount} itens\n`);

    console.log('✅ Seed concluído com sucesso!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Erro no seed:', error);
    process.exit(1);
  }
}

seedDatabase();
