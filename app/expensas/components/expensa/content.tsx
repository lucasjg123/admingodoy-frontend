import { CardContent } from '@/components/ui/card';
import ExpensaForm from './form';
import { Expensa } from '@/lib/schemas/expensa.schema';
import { formatMoney, formatPreviousMonth } from '@/lib/formats';

const ExpensaContent = ({ expensa }: { expensa: Expensa }) => {
  return (
    <CardContent>
      <p>
        EXPENSAS MES{' '}
        {formatPreviousMonth(
          expensa.departamentos.edificios.gastoscomunes?.vto1_gc
        )}
        : $
        {formatMoney(expensa.departamentos.edificios.gastoscomunes?.monto_gc)}
      </p>
      <p>
        % Participacion {expensa.departamentos.porc_depto}: $
        {formatMoney(expensa.vto1_exp)}
      </p>
      <br />
      <ExpensaForm expensa={expensa} />
    </CardContent>
  );
};

export default ExpensaContent;
