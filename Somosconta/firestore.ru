
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function isAdmin() {
      return request.auth != null
        && request.auth.token.admin == true;
    }

    match /inscricoes/{inscricaoId} {
      allow create: if
        request.resource.data.keys().hasOnly([
          'nome',
          'email',
          'telefone',
          'provincia',
          'curso',
          'modalidade',
          'observacoes',
          'estado',
          'criadoEm'
        ])
        && request.resource.data.nome is string
        && request.resource.data.nome.size() >= 2
        && request.resource.data.nome.size() <= 120
        && request.resource.data.email is string
        && request.resource.data.email.size() <= 254
        && request.resource.data.telefone is string
        && request.resource.data.telefone.size() <= 30
        && request.resource.data.provincia is string
        && request.resource.data.curso is string
        && request.resource.data.modalidade is string
        && request.resource.data.observacoes is string
        && request.resource.data.observacoes.size() <= 2000
        && request.resource.data.estado == 'Pendente'
        && request.resource.data.criadoEm == request.time;

      allow read: if isAdmin();

      allow update: if isAdmin()
        && request.resource.data.diff(resource.data)
          .affectedKeys().hasOnly(['estado'])
        && request.resource.data.estado in [
          'Pendente',
          'Em análise',
          'Confirmado',
          'Recusado'
        ];

      allow delete: if isAdmin();
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
