#!/bin/zsh
d=$1
cp ~/trial/crepo/hmm.h ~/trial/crepo/test.c ~/trial/HandmadeMath.h $d/
cd $d
if cc -std=c99 -Wall -Werror -I. color.c test.c -lm -o t > cc.log 2>&1; then ./t; echo "check_rc=$?"; else head -20 cc.log; echo "check_rc=compile_fail"; fi
