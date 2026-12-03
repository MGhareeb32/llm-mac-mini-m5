#!/bin/zsh
# driver_anim.sh <model key cnx|q36> <run key, e.g. cnx_a> <A0 cap min> [A0F cap min]
L=$HOME/trial/lad; k=$1; export RUNKEY=$2
[ -d $L/homes/$RUNKEY ] || cp -R $L/homes/$k $L/homes/$RUNKEY
w=$L/work/anim_$RUNKEY
$L/anim/run_node_anim.sh A0 $k $w $L/prompts/A0.txt $3 5 1 1
[ -n "$4" ] && $L/anim/run_node_anim.sh A0F $k $w $L/prompts/A0F.txt $4 5 0 0
echo DRIVER_DONE $RUNKEY
