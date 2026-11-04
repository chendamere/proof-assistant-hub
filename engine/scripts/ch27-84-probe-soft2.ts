import { just, fingerprint as fp } from './ch27-lab';

function hop(a: string, b: string) {
  const j = just(84, a, b);
  console.log(JSON.stringify(a.slice(0, 60)), '=>', JSON.stringify(b.slice(0, 80)), '::', j ?? 'null');
}

hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),i \\nPc r_10,'));
hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),k_2 \\nPc r_10,'));
hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),k_2 \\Pu,'));
hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),r_10 \\Pu,'));
hop(fp(',IsCpo(i;r_10),'), fp(',IsCpo(i;r_10),i \\Pu,'));
hop(fp(',IsCpo(i;r_10),Rcpo(i;r_10),'), fp(',IsCpo(i;r_10),i \\nPc r_10,Rcpo(i;r_10),'));
hop(fp(',IsCpo(i;r_10),Rcpo(i;r_10),'), fp(',IsCpo(i;r_10),k_2 \\Pu,Rcpo(i;r_10),'));
hop(fp(',k_1 \\Pu,Rcpo(k_1;r_10),'), fp(',k_1 \\Pu,')); // thm-Rcpo-null / R-i-null
hop(fp(',k_1 \\Pu,Rcpo(k_1;r_10),IsCpo(k_1;r_10),'), fp(',k_1 \\Pu,IsCpo(k_1;r_10),'));

// What is thm-R-i-result actually matching?
hop(fp(',R(i),'), fp(',R(i),i \\Pu,'));
hop(fp(','), fp(',k_2 \\Pu,'));
hop(fp(',IsCpo(i;r_10),k_1 \\Pu,'), fp(',IsCpo(i;r_10),k_1 \\Pu,k_2 \\Pu,'));
